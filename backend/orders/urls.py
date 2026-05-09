from django.urls import path
from .views import (
    CreateCheckoutSessionView,
    StripeWebhookView,
    OrderListView,
    OrderDetailView,
    AdminOrderListView,
)

urlpatterns = [
    path("checkout/",          CreateCheckoutSessionView.as_view(), name="create-checkout"),
    path("webhook/",           StripeWebhookView.as_view(),         name="stripe-webhook"),
    path("",                   OrderListView.as_view(),              name="order-list"),
    path("<uuid:pk>/",         OrderDetailView.as_view(),            name="order-detail"),
    path("admin/all/",         AdminOrderListView.as_view(),         name="admin-orders"),
]