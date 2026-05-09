from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    product_name  = serializers.CharField(source="product.name", read_only=True)
    product_image = serializers.ImageField(source="product.image", read_only=True)
    subtotal      = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model  = OrderItem
        fields = ("id", "product", "product_name", "product_image",
                  "quantity", "price", "subtotal")


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model  = Order
        fields = ("id", "status", "total_amount", "items",
                  "shipping_name", "shipping_email", "shipping_address",
                  "shipping_city", "shipping_postal_code", "shipping_country",
                  "created_at", "updated_at")
        read_only_fields = ("id", "status", "stripe_session_id",
                            "stripe_payment_intent", "created_at", "updated_at")


class CreateCheckoutSerializer(serializers.Serializer):
    items = serializers.ListField(
        child=serializers.DictField()
    )
    shipping_name        = serializers.CharField(max_length=200)
    shipping_email       = serializers.EmailField()
    shipping_address     = serializers.CharField()
    shipping_city        = serializers.CharField(max_length=100)
    shipping_postal_code = serializers.CharField(max_length=20)
    shipping_country     = serializers.CharField(max_length=100, default="CA")