from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from apps.accounts.models import Address, User, UserProfile
from apps.common.admin_helpers import badge, boolean_badge, image_preview


class UserProfileInline(admin.StackedInline):
    model = UserProfile
    extra = 0
    can_delete = False
    fields = ("avatar", "avatar_preview", "birth_date", "gender")
    readonly_fields = ("avatar_preview",)
    verbose_name_plural = "Profil"

    @admin.display(description="Avatar preview")
    def avatar_preview(self, obj):
        avatar = getattr(obj, "avatar", None) if obj else None
        return image_preview(avatar, "Avatar", width=120, height=120, empty_text="Avatar yo'q")


class AddressInline(admin.TabularInline):
    model = Address
    extra = 0
    fields = ("region", "district", "address_line", "landmark", "postal_code", "is_default")
    verbose_name_plural = "Manzillar"


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ("avatar_thumb", "email", "full_name", "phone", "activity", "is_staff", "created_at")
    list_filter = ("is_active", "is_staff", "is_superuser", "created_at")
    search_fields = ("email", "first_name", "last_name", "phone")
    ordering = ("-created_at",)
    readonly_fields = ("last_login", "created_at", "updated_at")
    inlines = (UserProfileInline, AddressInline)
    filter_horizontal = ("groups", "user_permissions")

    fieldsets = (
        ("Asosiy ma'lumotlar", {"fields": ("email", "password")}),
        ("Profil", {"fields": ("first_name", "last_name", "phone")}),
        (
            "Ruxsatlar",
            {"fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions")},
        ),
        ("Tizim", {"fields": ("last_login", "created_at", "updated_at")}),
    )
    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": (
                    "email",
                    "password1",
                    "password2",
                    "first_name",
                    "last_name",
                    "phone",
                    "is_active",
                    "is_staff",
                ),
            },
        ),
    )

    def get_queryset(self, request):
        return super().get_queryset(request).select_related("profile")

    @admin.display(description="Avatar")
    def avatar_thumb(self, obj):
        profile = getattr(obj, "profile", None)
        avatar = getattr(profile, "avatar", None)
        return image_preview(avatar, obj.email, empty_text="Avatar yo'q")

    @admin.display(description="F.I.Sh")
    def full_name(self, obj):
        full_name = f"{obj.first_name} {obj.last_name}".strip()
        return full_name or "Kiritilmagan"

    @admin.display(description="Holat")
    def activity(self, obj):
        if obj.is_staff and obj.is_active:
            return badge("Admin faol", "brand")
        return boolean_badge(obj.is_active, "Faol", "Bloklangan")


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ("avatar_thumb", "user", "gender", "birth_date", "updated_at")
    search_fields = ("user__email",)
    list_filter = ("gender",)
    readonly_fields = ("avatar_preview", "created_at", "updated_at")
    autocomplete_fields = ("user",)
    fields = ("user", "avatar", "avatar_preview", "birth_date", "gender", "created_at", "updated_at")

    @admin.display(description="Avatar")
    def avatar_thumb(self, obj):
        return image_preview(obj.avatar, obj.user.email, empty_text="Avatar yo'q")

    @admin.display(description="Katta preview")
    def avatar_preview(self, obj):
        return image_preview(obj.avatar, obj.user.email, width=180, height=180, empty_text="Avatar yo'q")


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ("user", "region", "district", "short_address", "is_default", "updated_at")
    search_fields = ("user__email", "region", "district", "address_line", "landmark")
    list_filter = ("is_default", "region", "district")
    autocomplete_fields = ("user",)

    @admin.display(description="Manzil")
    def short_address(self, obj):
        return obj.address_line[:60]
