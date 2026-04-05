from django.contrib import admin
from django.db.models import Count

from apps.cart.models import Cart, CartItem
from apps.common.admin_helpers import format_amount


class CartItemInline(admin.TabularInline):
    model = CartItem
    extra = 0
    fields = ("product", "variant", "quantity", "price_at_time", "line_total")
    readonly_fields = ("line_total",)
    autocomplete_fields = ("product", "variant")

    @admin.display(description="Jami")
    def line_total(self, obj):
        return format_amount(obj.quantity * obj.price_at_time)


@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):
    list_display = ("user", "items_count", "cart_total", "updated_at")
    search_fields = ("user__email",)
    autocomplete_fields = ("user",)
    inlines = (CartItemInline,)

    def get_queryset(self, request):
        return super().get_queryset(request).select_related("user").annotate(items_total=Count("items"))

    @admin.display(description="Mahsulotlar", ordering="items_total")
    def items_count(self, obj):
        return obj.items_total

    @admin.display(description="Umumiy summa")
    def cart_total(self, obj):
        total = sum(item.quantity * item.price_at_time for item in obj.items.all())
        return format_amount(total)


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ("cart", "product", "variant", "quantity", "price_at_time")
    search_fields = ("cart__user__email", "product__name")
    list_filter = ("created_at",)
    autocomplete_fields = ("cart", "product", "variant")
