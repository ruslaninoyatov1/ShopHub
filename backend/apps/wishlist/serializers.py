from rest_framework import serializers

from apps.products.serializers import ProductListSerializer
from apps.wishlist.models import Wishlist


class WishlistSerializer(serializers.ModelSerializer):
    product = ProductListSerializer(read_only=True)

    class Meta:
        model = Wishlist
        fields = ("id", "product", "created_at")


class WishlistToggleSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()

