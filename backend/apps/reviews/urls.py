from django.urls import path

from apps.reviews.views import ProductReviewListCreateView


urlpatterns = [
    path("products/<int:product_id>/reviews/", ProductReviewListCreateView.as_view(), name="product_reviews"),
]

