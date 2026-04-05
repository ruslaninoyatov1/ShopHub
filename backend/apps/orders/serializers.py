from decimal import Decimal

from django.db import transaction
from rest_framework import serializers

from apps.cart.models import Cart
from apps.orders.models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = (
            "id",
            "product_name",
            "product_price",
            "quantity",
            "subtotal",
            "variant_snapshot",
        )


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    status_display = serializers.CharField(source="get_status_display", read_only=True)
    payment_status_display = serializers.CharField(source="get_payment_status_display", read_only=True)
    payment_method_display = serializers.CharField(source="get_payment_method_display", read_only=True)
    item_count = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = (
            "id",
            "order_number",
            "total_amount",
            "shipping_amount",
            "discount_amount",
            "final_amount",
            "payment_method",
            "payment_method_display",
            "payment_status",
            "payment_status_display",
            "status",
            "status_display",
            "full_name",
            "phone",
            "email",
            "region",
            "district",
            "address_line",
            "note",
            "created_at",
            "item_count",
            "items",
        )

    def get_item_count(self, obj):
        return obj.items.count()


class OrderCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = (
            "full_name",
            "phone",
            "email",
            "region",
            "district",
            "address_line",
            "note",
            "payment_method",
        )

    def validate(self, attrs):
        user = self.context["request"].user
        cart = Cart.objects.prefetch_related("items__product", "items__variant").filter(user=user).first()
        if not cart or not cart.items.exists():
            raise serializers.ValidationError("Cart is empty.")
        attrs["cart"] = cart
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        user = self.context["request"].user
        cart = validated_data.pop("cart")
        items = list(cart.items.select_related("product", "variant"))

        total_amount = Decimal("0.00")
        shipping_amount = Decimal("0.00")

        for item in items:
            product = item.product
            variant = item.variant
            available_stock = min(variant.stock, product.stock) if variant else product.stock
            if item.quantity > available_stock:
                raise serializers.ValidationError(
                    f"Not enough stock for {product.name}."
                )
            total_amount += item.price_at_time * item.quantity

        if total_amount < Decimal("500000.00"):
            shipping_amount = Decimal("30000.00")

        order = Order.objects.create(
            user=user,
            total_amount=total_amount,
            shipping_amount=shipping_amount,
            final_amount=total_amount + shipping_amount,
            **validated_data,
        )

        for item in items:
            product = item.product
            variant = item.variant
            if variant:
                variant.stock -= item.quantity
                variant.save(update_fields=["stock", "updated_at"])
            product.stock -= item.quantity
            product.save(update_fields=["stock", "updated_at"])

            variant_snapshot = {}
            if variant:
                variant_snapshot = {
                    "id": variant.id,
                    "name": variant.name,
                    "value": variant.value,
                    "extra_price": str(variant.extra_price),
                }

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product.name,
                product_price=item.price_at_time,
                quantity=item.quantity,
                subtotal=item.price_at_time * item.quantity,
                variant_snapshot=variant_snapshot,
            )

        cart.items.all().delete()
        return order
