import json

from django.contrib import admin
from django.db.models import Count
from django.utils.html import format_html

from apps.common.admin_helpers import badge, format_amount
from apps.orders.models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    can_delete = False
    fields = ("product", "product_name", "product_price", "quantity", "subtotal", "variant_preview")
    readonly_fields = ("product", "product_name", "product_price", "quantity", "subtotal", "variant_preview")

    @admin.display(description="Variant snapshot")
    def variant_preview(self, obj):
        if not obj.variant_snapshot:
            return badge("Variant yo'q", "muted")
        return format_html(
            '<pre class="admin-json-preview">{}</pre>',
            json.dumps(obj.variant_snapshot, ensure_ascii=True, indent=2),
        )


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "order_number",
        "customer_summary",
        "status_badge",
        "payment_badge",
        "final_amount_display",
        "items_count",
        "created_at",
    )
    list_filter = ("status", "payment_status", "payment_method", "created_at")
    search_fields = ("order_number", "full_name", "phone", "email", "user__email")
    autocomplete_fields = ("user",)
    readonly_fields = ("order_number", "address_preview", "financial_summary", "created_at", "updated_at")
    inlines = (OrderItemInline,)
    fieldsets = (
        ("Buyurtma", {"fields": ("user", "order_number", "status", "payment_method", "payment_status")}),
        ("Mijoz", {"fields": ("full_name", "phone", "email")}),
        ("Yetkazib berish", {"fields": ("region", "district", "address_line", "note", "address_preview")}),
        ("Moliyaviy ko'rsatkichlar", {"fields": ("financial_summary",)}),
        ("Tizim", {"classes": ("collapse",), "fields": ("created_at", "updated_at")}),
    )

    def get_queryset(self, request):
        return super().get_queryset(request).select_related("user").annotate(items_total=Count("items"))

    @admin.display(description="Mijoz")
    def customer_summary(self, obj):
        return format_html(
            '<div class="admin-meta-stack"><strong>{}</strong><span>{}</span><span>{}</span></div>',
            obj.full_name,
            obj.phone,
            obj.user.email,
        )

    @admin.display(description="Status")
    def status_badge(self, obj):
        tone_map = {
            Order.Status.PENDING: "warning",
            Order.Status.CONFIRMED: "info",
            Order.Status.PROCESSING: "brand",
            Order.Status.SHIPPED: "neutral",
            Order.Status.DELIVERED: "success",
            Order.Status.CANCELLED: "danger",
        }
        return badge(obj.get_status_display(), tone_map.get(obj.status, "neutral"))

    @admin.display(description="To'lov")
    def payment_badge(self, obj):
        tone_map = {
            Order.PaymentStatus.UNPAID: "warning",
            Order.PaymentStatus.PAID: "success",
            Order.PaymentStatus.FAILED: "danger",
        }
        label = f"{obj.get_payment_status_display()} / {obj.get_payment_method_display()}"
        return badge(label, tone_map.get(obj.payment_status, "neutral"))

    @admin.display(description="Yakuniy summa")
    def final_amount_display(self, obj):
        return format_amount(obj.final_amount)

    @admin.display(description="Pozitsiyalar", ordering="items_total")
    def items_count(self, obj):
        return obj.items_total

    @admin.display(description="Manzil preview")
    def address_preview(self, obj):
        return format_html(
            '<div class="admin-meta-stack"><strong>{}, {}</strong><span>{}</span><span>{}</span></div>',
            obj.region,
            obj.district,
            obj.address_line,
            obj.note or "Izoh yo'q",
        )

    @admin.display(description="Moliyaviy ko'rsatkichlar")
    def financial_summary(self, obj):
        return format_html(
            '<div class="admin-meta-stack"><strong>Yakuniy: {}</strong><span>Mahsulotlar: {}</span><span>Yetkazib berish: {}</span><span>Chegirma: {}</span></div>',
            format_amount(obj.final_amount),
            format_amount(obj.total_amount),
            format_amount(obj.shipping_amount),
            format_amount(obj.discount_amount),
        )


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ("order", "product_name", "quantity", "product_price", "subtotal")
    search_fields = ("order__order_number", "product_name")
    autocomplete_fields = ("order", "product")
