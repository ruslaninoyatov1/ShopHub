from django.urls import path

from apps.products.views import (
    DiscountProductListView,
    FeaturedProductListView,
    NewProductListView,
    ProductDetailView,
    ProductListView,
)


urlpatterns = [
    path("", ProductListView.as_view(), name="product_list"),
    path("featured/", FeaturedProductListView.as_view(), name="featured_products"),
    path("new/", NewProductListView.as_view(), name="new_products"),
    path("discount/", DiscountProductListView.as_view(), name="discount_products"),
    path("<slug:slug>/", ProductDetailView.as_view(), name="product_detail"),
]

