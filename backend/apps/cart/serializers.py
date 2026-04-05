from decimal import Decimal

from rest_framework import serializers

from apps.cart.models import Cart, CartItem
from apps.products.models import Product, ProductVariant


class CartItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)
    product_slug = serializers.CharField(source="product.slug", read_only=True)
    product_brand = serializers.CharField(source="product.brand.name", read_only=True, default="")
    product_image = serializers.SerializerMethodField()
    available_stock = serializers.SerializerMethodField()
    variant_label = serializers.SerializerMethodField()
    line_total = serializers.SerializerMethodField()

    class Meta:
        model = CartItem
        fields = (
            "id",
            "product",
            "product_name",
            "product_slug",
            "product_brand",
            "product_image",
            "variant",
            "variant_label",
            "quantity",
            "available_stock",
            "price_at_time",
            "line_total",
        )

    def get_product_image(self, obj):
        image = obj.product.images.filter(is_main=True).first() or obj.product.images.first()
        if image and image.image:
            return image.image.url
        return None

    def get_available_stock(self, obj):
        if obj.variant:
            return min(obj.variant.stock, obj.product.stock)
        return obj.product.stock

    def get_variant_label(self, obj):
        if not obj.variant:
            return None
        return f"{obj.variant.name}: {obj.variant.value}"

    def get_line_total(self, obj):
        return obj.price_at_time * obj.quantity


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True)
    subtotal = serializers.SerializerMethodField()
    shipping = serializers.SerializerMethodField()
    total = serializers.SerializerMethodField()

    class Meta:
        model = Cart
        fields = ("id", "items", "subtotal", "shipping", "total", "updated_at")

    def get_subtotal(self, obj):
        return sum(item.price_at_time * item.quantity for item in obj.items.all())

    def get_shipping(self, obj):
        subtotal = self.get_subtotal(obj)
        return Decimal("0.00") if subtotal >= Decimal("500000.00") else Decimal("30000.00")

    def get_total(self, obj):
        return self.get_subtotal(obj) + self.get_shipping(obj)


class AddCartItemSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    variant_id = serializers.IntegerField(required=False, allow_null=True)
    quantity = serializers.IntegerField(min_value=1, default=1)

    def validate(self, attrs):
        try:
            product = Product.objects.get(pk=attrs["product_id"], is_active=True)
        except Product.DoesNotExist as exc:
            raise serializers.ValidationError({"product_id": "Product not found."}) from exc

        variant = None
        variant_id = attrs.get("variant_id")
        if product.variants.exists():
            if not variant_id:
                raise serializers.ValidationError({"variant_id": "Variant is required for this product."})
            try:
                variant = ProductVariant.objects.get(pk=variant_id, product=product)
            except ProductVariant.DoesNotExist as exc:
                raise serializers.ValidationError({"variant_id": "Variant not found."}) from exc
            if variant.stock < attrs["quantity"]:
                raise serializers.ValidationError({"quantity": "Not enough variant stock."})
            if product.stock < attrs["quantity"]:
                raise serializers.ValidationError({"quantity": "Not enough product stock."})
        elif product.stock < attrs["quantity"]:
            raise serializers.ValidationError({"quantity": "Not enough stock."})

        attrs["product"] = product
        attrs["variant"] = variant
        return attrs

    def save(self, **kwargs):
        user = self.context["request"].user
        cart, _ = Cart.objects.get_or_create(user=user)
        product = self.validated_data["product"]
        variant = self.validated_data["variant"]
        quantity = self.validated_data["quantity"]
        unit_price = product.price + (variant.extra_price if variant else Decimal("0.00"))

        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product,
            variant=variant,
            defaults={"quantity": quantity, "price_at_time": unit_price},
        )
        if not created:
            cart_item.quantity += quantity
            available_stock = min(variant.stock, product.stock) if variant else product.stock
            if cart_item.quantity > available_stock:
                raise serializers.ValidationError({"quantity": "Requested quantity exceeds stock."})
            cart_item.price_at_time = unit_price
            cart_item.save()
        return cart


class UpdateCartItemSerializer(serializers.Serializer):
    quantity = serializers.IntegerField(min_value=1)

    def validate_quantity(self, value):
        item = self.context["item"]
        stock = min(item.variant.stock, item.product.stock) if item.variant else item.product.stock
        if value > stock:
            raise serializers.ValidationError("Requested quantity exceeds stock.")
        return value
