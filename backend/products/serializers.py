from __future__ import annotations
from rest_framework import serializers
from .models import Category, Product, ProductImage, Review


class CategorySerializer(serializers.ModelSerializer):
    product_count = serializers.IntegerField(read_only=True)

    class Meta:
        model  = Category
        fields = ("id", "name", "slug", "description", "image", "product_count")


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model  = ProductImage
        fields = ("id", "image", "is_primary")


class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model  = Review
        fields = ("id", "username", "rating", "comment", "created_at")
        read_only_fields = ("created_at",)

    def create(self, validated_data):
        validated_data["user"] = self.context["request"].user
        return super().create(validated_data)


class ProductListSerializer(serializers.ModelSerializer):
    category_name    = serializers.CharField(source="category.name", read_only=True)
    discount_percent = serializers.IntegerField(read_only=True)
    in_stock         = serializers.BooleanField(read_only=True)

    class Meta:
        model  = Product
        fields = ("id", "name", "slug", "price", "compare_price",
                  "image", "category_name", "discount_percent",
                  "in_stock", "is_featured", "created_at")


class ProductDetailSerializer(ProductListSerializer):
    images  = ProductImageSerializer(many=True, read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    avg_rating = serializers.SerializerMethodField()

    class Meta(ProductListSerializer.Meta):
        fields = ProductListSerializer.Meta.fields + (
            "description", "stock", "images", "reviews", "avg_rating"
        )

    def get_avg_rating(self, obj) -> float | None:
        reviews = obj.reviews.all()
        if not reviews:
            return None
        return round(sum(r.rating for r in reviews) / len(reviews), 1)