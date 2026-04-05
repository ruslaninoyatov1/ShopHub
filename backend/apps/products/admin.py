from django.contrib import admin
from django.utils.html import format_html

from apps.common.admin_helpers import badge, boolean_badge, format_amount, image_preview, money
from apps.products.models import Brand, Product, ProductImage, ProductSpecification, ProductVariant


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1
    fields = ("image", "image_preview_inline", "is_main", "sort_order")
    readonly_fields = ("image_preview_inline",)

    @admin.display(description="Preview")
    def image_preview_inline(self, obj):
        image = getattr(obj, "image", None) if obj else None
        return image_preview(image, "Product image", width=120, height=90, empty_text="Rasm yo'q")


class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 0
    fields = ("name", "value", "extra_price", "stock")


class ProductSpecificationInline(admin.TabularInline):
    model = ProductSpecification
    extra = 0
    fields = ("key", "value", "sort_order")


@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ("logo_thumb", "name", "slug", "is_active", "updated_at")
    list_editable = ("is_active",)
    search_fields = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}
    readonly_fields = ("logo_preview", "created_at", "updated_at")
    fields = ("name", "slug", "logo", "logo_preview", "is_active", "created_at", "updated_at")

    @admin.display(description="Logo")
    def logo_thumb(self, obj):
        return image_preview(obj.logo, obj.name, empty_text="Logo yo'q")

    @admin.display(description="Katta preview")
    def logo_preview(self, obj):
        image = getattr(obj, "logo", None) if obj else None
        name = getattr(obj, "name", "Brand")
        return image_preview(image, name, width=220, height=140, empty_text="Logo hali yuklanmagan")


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "main_image_thumb",
        "name",
        "category",
        "brand",
        "price_summary",
        "stock_status",
        "feature_status",
        "is_active",
        "updated_at",
    )
    list_filter = ("is_active", "is_featured", "category", "brand", "created_at")
    search_fields = ("name", "slug", "sku", "short_description", "description")
    prepopulated_fields = {"slug": ("name",)}
    autocomplete_fields = ("category", "brand")
    list_select_related = ("category", "brand")
    readonly_fields = (
        "main_image_preview",
        "discount_preview",
        "rating_avg",
        "review_count",
        "created_at",
        "updated_at",
    )
    inlines = (ProductImageInline, ProductVariantInline, ProductSpecificationInline)
    fieldsets = (
        ("Asosiy ma'lumotlar", {"fields": ("category", "brand", "name", "slug", "sku")}),
        ("Tavsif", {"fields": ("short_description", "description")}),
        ("Narx va zaxira", {"fields": ("price", "old_price", "discount_preview", "stock")}),
        ("Holat", {"fields": ("is_active", "is_featured")}),
        ("Ko'rsatkichlar", {"fields": ("rating_avg", "review_count", "main_image_preview")}),
        ("Tizim", {"classes": ("collapse",), "fields": ("created_at", "updated_at")}),
    )

    def get_queryset(self, request):
        return super().get_queryset(request).select_related("category", "brand").prefetch_related("images")

    def _main_image(self, obj):
        images = list(obj.images.all())
        if not images:
            return None
        for item in images:
            if item.is_main:
                return item
        return images[0]

    @admin.display(description="Preview")
    def main_image_thumb(self, obj):
        main_image = self._main_image(obj)
        image = main_image.image if main_image else None
        return image_preview(image, obj.name, empty_text="Rasm yo'q")

    @admin.display(description="Mahsulot preview")
    def main_image_preview(self, obj):
        main_image = self._main_image(obj) if obj else None
        image = main_image.image if main_image else None
        name = getattr(obj, "name", "Mahsulot")
        return image_preview(image, name, width=260, height=180, empty_text="Asosiy rasm hali yuklanmagan")

    @admin.display(description="Narx")
    def price_summary(self, obj):
        if obj.old_price and obj.old_price > obj.price:
            return format_html(
                '<div class="admin-price-stack"><strong>{}</strong><span>{}</span>{}</div>',
                format_amount(obj.price),
                format_amount(obj.old_price),
                badge(f"-{obj.discount_percentage}%", "warning"),
            )
        return money(obj.price)

    @admin.display(description="Chegirma")
    def discount_preview(self, obj):
        if obj.old_price and obj.old_price > obj.price:
            return badge(f"{obj.discount_percentage}% chegirma", "warning")
        return badge("Chegirma yo'q", "muted")

    @admin.display(description="Zaxira")
    def stock_status(self, obj):
        if obj.stock <= 0:
            return badge("Tugagan", "danger")
        if obj.stock <= 5:
            return badge(f"Kamyob ({obj.stock})", "warning")
        return badge(f"Omborda ({obj.stock})", "success")

    @admin.display(description="Featured")
    def feature_status(self, obj):
        return boolean_badge(obj.is_featured, "Featured", "Oddiy")


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ("image_thumb", "product", "is_main", "sort_order", "created_at")
    list_filter = ("is_main", "created_at")
    search_fields = ("product__name",)
    autocomplete_fields = ("product",)
    readonly_fields = ("image_preview_card", "created_at", "updated_at")
    fields = ("product", "image", "image_preview_card", "is_main", "sort_order", "created_at", "updated_at")

    @admin.display(description="Preview")
    def image_thumb(self, obj):
        return image_preview(obj.image, obj.product.name, empty_text="Rasm yo'q")

    @admin.display(description="Katta preview")
    def image_preview_card(self, obj):
        image = getattr(obj, "image", None) if obj else None
        alt = getattr(getattr(obj, "product", None), "name", "Mahsulot")
        return image_preview(image, alt, width=240, height=160, empty_text="Rasm hali yuklanmagan")


@admin.register(ProductVariant)
class ProductVariantAdmin(admin.ModelAdmin):
    list_display = ("product", "name", "value", "extra_price", "stock")
    list_filter = ("name",)
    search_fields = ("product__name", "name", "value")
    autocomplete_fields = ("product",)


@admin.register(ProductSpecification)
class ProductSpecificationAdmin(admin.ModelAdmin):
    list_display = ("product", "key", "value", "sort_order")
    search_fields = ("product__name", "key", "value")
    autocomplete_fields = ("product",)
