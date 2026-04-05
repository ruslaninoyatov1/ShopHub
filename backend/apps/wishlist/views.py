from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.products.models import Product
from apps.wishlist.models import Wishlist
from apps.wishlist.serializers import WishlistSerializer, WishlistToggleSerializer


class WishlistListView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        queryset = Wishlist.objects.filter(user=request.user).select_related("product", "product__brand")
        return Response(WishlistSerializer(queryset, many=True).data)


class WishlistToggleView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = WishlistToggleSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        product = Product.objects.filter(pk=serializer.validated_data["product_id"], is_active=True).first()
        if not product:
            return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)

        item = Wishlist.objects.filter(user=request.user, product=product).first()
        if item:
            item.delete()
            return Response({"message": "Removed from wishlist.", "is_favorite": False})

        Wishlist.objects.create(user=request.user, product=product)
        return Response({"message": "Added to wishlist.", "is_favorite": True}, status=status.HTTP_201_CREATED)

