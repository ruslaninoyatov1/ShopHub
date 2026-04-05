from django.contrib import admin

from apps.banners.models import Banner
from apps.common.admin_helpers import image_preview


@admin.register(Banner)
class BannerAdmin(admin.ModelAdmin):
    list_display = ("image_thumb", "title", "subtitle", "button_text", "order", "is_active", "updated_at")
    list_editable = ("order", "is_active")
    search_fields = ("title", "subtitle", "button_text", "button_link")
    list_filter = ("is_active",)
    readonly_fields = ("image_preview_card", "created_at", "updated_at")
    fields = (
        "title",
        "subtitle",
        "image",
        "image_preview_card",
        "button_text",
        "button_link",
        "is_active",
        "order",
        "created_at",
        "updated_at",
    )

    @admin.display(description="Preview")
    def image_thumb(self, obj):
        return image_preview(obj.image, obj.title, empty_text="Banner yo'q")

    @admin.display(description="Banner preview")
    def image_preview_card(self, obj):
        image = getattr(obj, "image", None) if obj else None
        title = getattr(obj, "title", "Banner")
        return image_preview(image, title, width=260, height=140, empty_text="Banner hali yuklanmagan")
