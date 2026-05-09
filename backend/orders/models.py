from django.db import models
import uuid


class Order(models.Model):
    STATUS_CHOICES = [
        ("pending",    "Pending"),
        ("paid",       "Paid"),
        ("processing", "Processing"),
        ("shipped",    "Shipped"),
        ("delivered",  "Delivered"),
        ("cancelled",  "Cancelled"),
        ("refunded",   "Refunded"),
    ]

    id                   = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user                 = models.ForeignKey("users.User", on_delete=models.CASCADE,
                                             related_name="orders")
    status               = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    total_amount         = models.DecimalField(max_digits=10, decimal_places=2)
    stripe_session_id    = models.CharField(max_length=300, blank=True)
    stripe_payment_intent = models.CharField(max_length=300, blank=True)
    shipping_name        = models.CharField(max_length=200)
    shipping_email       = models.EmailField()
    shipping_address     = models.TextField()
    shipping_city        = models.CharField(max_length=100)
    shipping_postal_code = models.CharField(max_length=20)
    shipping_country     = models.CharField(max_length=100, default="CA")
    created_at           = models.DateTimeField(auto_now_add=True)
    updated_at           = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"Order {self.id} — {self.status}"


class OrderItem(models.Model):
    order     = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    product   = models.ForeignKey("products.Product", on_delete=models.PROTECT)
    quantity  = models.PositiveIntegerField(default=1)
    price     = models.DecimalField(max_digits=10, decimal_places=2)

    @property
    def subtotal(self):
        return self.price * self.quantity

    def __str__(self) -> str:
        return f"{self.quantity}× {self.product.name}"