from django.contrib import admin

from apps.common.admin_helpers import badge, boolean_badge
from apps.reviews.models import Review


@admin.action(description="Tanlangan sharhlarni tasdiqlash")
def approve_reviews(modeladmin, request, queryset):
    queryset.update(is_approved=True)


@admin.action(description="Tanlangan sharhlarni tasdiqdan chiqarish")
def unapprove_reviews(modeladmin, request, queryset):
    queryset.update(is_approved=False)


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("product", "user", "rating_badge", "is_approved_badge", "created_at")
    list_filter = ("is_approved", "rating", "created_at")
    search_fields = ("product__name", "user__email", "comment")
    autocomplete_fields = ("product", "user")
    actions = (approve_reviews, unapprove_reviews)

    @admin.display(description="Baho")
    def rating_badge(self, obj):
        return badge(f"{obj.rating}/5", "info")

    @admin.display(description="Moderatsiya")
    def is_approved_badge(self, obj):
        return boolean_badge(obj.is_approved, "Tasdiqlangan", "Kutmoqda")
