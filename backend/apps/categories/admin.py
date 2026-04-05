from django.contrib import admin
from django.db.models import Count

from apps.categories.models import Category
from apps.common.admin_helpers import image_preview


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("image_thumb", "name", "parent", "sort_order", "is_active", "product_count", "updated_at")
    list_editable = ("sort_order", "is_active")
    list_filter = ("is_active", "parent")
    search_fields = ("name", "slug", "icon")
    prepopulated_fields = {"slug": ("name",)}
    readonly_fields = ("image_preview_card", "created_at", "updated_at")
    fields = (
        "name",
        "slug",
        "parent",
        "image",
        "image_preview_card",
        "icon",
        "is_active",
        "sort_order",
        "created_at",
        "updated_at",
    )

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(product_count_value=Count("products"))

    @admin.display(description="Preview")
    def image_thumb(self, obj):
        return image_preview(obj.image, obj.name, empty_text="Rasm yo'q")

    @admin.display(description="Katta preview")
    def image_preview_card(self, obj):
        image = getattr(obj, "image", None) if obj else None
        name = getattr(obj, "name", "Kategoriya")
        return image_preview(image, name, width=240, height=160, empty_text="Rasm hali yuklanmagan")

    @admin.display(description="Mahsulotlar soni", ordering="product_count_value")
    def product_count(self, obj):
        return obj.product_count_value
