from django.contrib import admin
from .models import Category, Product, ProductImage, Review


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display  = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display   = ("name", "category", "price", "stock", "is_active", "is_featured")
    list_filter    = ("is_active", "is_featured", "category")
    list_editable  = ("price", "stock", "is_active", "is_featured")
    search_fields  = ("name",)
    prepopulated_fields = {"slug": ("name",)}
    inlines        = [ProductImageInline]
    readonly_fields = ("stripe_price_id",)


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("product", "user", "rating", "created_at")
    list_filter  = ("rating",)