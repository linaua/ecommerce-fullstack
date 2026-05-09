import stripe
from django.conf import settings
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Order, OrderItem
from .serializers import OrderSerializer, CreateCheckoutSerializer
from products.models import Product

stripe.api_key = settings.STRIPE_SECRET_KEY


class CreateCheckoutSessionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = CreateCheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        items_data = data["items"]
        line_items = []
        total      = 0
        order_items_to_create = []

        for item in items_data:
            product_id = item.get("product_id")
            quantity   = int(item.get("quantity", 1))
            try:
                product = Product.objects.get(id=product_id, is_active=True)
            except Product.DoesNotExist:
                return Response(
                    {"error": f"Product {product_id} not found"},
                    status=status.HTTP_400_BAD_REQUEST
                )
            if product.stock < quantity:
                return Response(
                    {"error": f"Not enough stock for {product.name}"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            price_cents = int(product.price * 100)
            total      += product.price * quantity

            line_items.append({
                "price_data": {
                    "currency":     "cad",
                    "unit_amount":  price_cents,
                    "product_data": {
                        "name":   product.name,
                        "images": [
                            request.build_absolute_uri(product.image.url)
                        ] if product.image else [],
                    },
                },
                "quantity": quantity,
            })
            order_items_to_create.append((product, quantity, product.price))

        # Create order
        order = Order.objects.create(
            user                 = request.user,
            total_amount         = total,
            shipping_name        = data["shipping_name"],
            shipping_email       = data["shipping_email"],
            shipping_address     = data["shipping_address"],
            shipping_city        = data["shipping_city"],
            shipping_postal_code = data["shipping_postal_code"],
            shipping_country     = data["shipping_country"],
        )

        for product, quantity, price in order_items_to_create:
            OrderItem.objects.create(
                order=order, product=product, quantity=quantity, price=price
            )

        # Create Stripe session
        session = stripe.checkout.Session.create(
            payment_method_types=["card"],
            line_items=line_items,
            mode="payment",
            success_url=f"{settings.FRONTEND_URL}/checkout/success?session_id={{CHECKOUT_SESSION_ID}}",
            cancel_url=f"{settings.FRONTEND_URL}/cart",
            customer_email=request.user.email,
            metadata={
                "order_id":  str(order.id),
                "user_id":   str(request.user.id),
            },
        )

        order.stripe_session_id = session.id
        order.save()

        return Response({"session_id": session.id, "url": session.url})


@method_decorator(csrf_exempt, name="dispatch")
class StripeWebhookView(APIView):
    permission_classes = [permissions.AllowAny]
    authentication_classes = []

    def post(self, request):
        payload   = request.body
        sig_header = request.META.get("HTTP_STRIPE_SIGNATURE", "")

        try:
            event = stripe.Webhook.construct_event(
                payload, sig_header, settings.STRIPE_WEBHOOK_SECRET
            )
        except (ValueError, stripe.error.SignatureVerificationError):
            return Response(status=status.HTTP_400_BAD_REQUEST)

        if event["type"] == "checkout.session.completed":
            session  = event["data"]["object"]
            order_id = session["metadata"].get("order_id")
            try:
                order = Order.objects.get(id=order_id)
                order.status = "paid"
                order.stripe_payment_intent = session.get("payment_intent", "")
                order.save()
                # Reduce stock
                for item in order.items.all():
                    item.product.stock -= item.quantity
                    item.product.save()
            except Order.DoesNotExist:
                pass

        elif event["type"] == "checkout.session.expired":
            session  = event["data"]["object"]
            order_id = session["metadata"].get("order_id")
            try:
                Order.objects.filter(id=order_id, status="pending").update(
                    status="cancelled"
                )
            except Exception:
                pass

        return Response({"status": "ok"})


class OrderListView(generics.ListAPIView):
    serializer_class   = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related("items__product")


class OrderDetailView(generics.RetrieveAPIView):
    serializer_class   = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)


class AdminOrderListView(generics.ListAPIView):
    serializer_class   = OrderSerializer
    permission_classes = [permissions.IsAdminUser]
    queryset           = Order.objects.all().prefetch_related("items__product")
    filterset_fields   = ["status"]