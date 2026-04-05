from django.db.models import Avg, Count
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.orders.models import Order
from apps.products.models import Product
from apps.reviews.models import Review
from apps.reviews.serializers import ReviewSerializer


class ProductReviewListCreateView(APIView):
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get(self, request, product_id):
        queryset = Review.objects.filter(product_id=product_id, is_approved=True).select_related("user")
        return Response(ReviewSerializer(queryset, many=True).data)

    def post(self, request, product_id):
        product = Product.objects.filter(pk=product_id, is_active=True).first()
        if not product:
            return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)

        has_purchased = Order.objects.filter(
            user=request.user,
            status=Order.Status.DELIVERED,
            items__product=product,
        ).exists()
        if not has_purchased:
            return Response(
                {"message": "Only customers who purchased this product can leave a review."},
                status=status.HTTP_403_FORBIDDEN,
            )

        if Review.objects.filter(user=request.user, product=product).exists():
            return Response(
                {"message": "You have already reviewed this product."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = ReviewSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        Review.objects.create(
            user=request.user,
            product=product,
            rating=serializer.validated_data["rating"],
            comment=serializer.validated_data.get("comment", ""),
        )

        aggregate = product.reviews.filter(is_approved=True).aggregate(avg=Avg("rating"), count=Count("id"))
        product.rating_avg = aggregate["avg"] or 0
        product.review_count = aggregate["count"] or 0
        product.save(update_fields=["rating_avg", "review_count", "updated_at"])

        return Response({"message": "Review submitted for moderation."}, status=status.HTTP_201_CREATED)
