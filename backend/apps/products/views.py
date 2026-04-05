from django.db.models import F, Q
from rest_framework import generics

from apps.products.models import Product
from apps.products.serializers import ProductDetailSerializer, ProductListSerializer


class ProductQuerysetMixin:
    ordering_map = {
        "price": "price",
        "-price": "-price",
        "-created_at": "-created_at",
        "created_at": "created_at",
        "-rating_avg": "-rating_avg",
        "-review_count": "-review_count",
    }

    def get_base_queryset(self):
        queryset = Product.objects.filter(is_active=True).select_related("brand", "category").prefetch_related(
            "images",
            "variants",
            "specifications",
        )

        params = self.request.query_params
        search = params.get("search")
        category_slug = params.get("category")
        brand_slug = params.get("brand")
        min_price = params.get("min_price")
        max_price = params.get("max_price")
        ordering = params.get("ordering")

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search)
                | Q(short_description__icontains=search)
                | Q(description__icontains=search)
            )
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        if brand_slug:
            queryset = queryset.filter(brand__slug=brand_slug)
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)
        if ordering in self.ordering_map:
            queryset = queryset.order_by(self.ordering_map[ordering])

        return queryset


class ProductListView(ProductQuerysetMixin, generics.ListAPIView):
    serializer_class = ProductListSerializer

    def get_queryset(self):
        return self.get_base_queryset()


class ProductDetailView(generics.RetrieveAPIView):
    serializer_class = ProductDetailSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return Product.objects.filter(is_active=True).select_related("brand", "category").prefetch_related(
            "images",
            "variants",
            "specifications",
        )


class FeaturedProductListView(ProductListView):
    def get_queryset(self):
        return self.get_base_queryset().filter(is_featured=True)


class NewProductListView(ProductListView):
    def get_queryset(self):
        return self.get_base_queryset().order_by("-created_at")


class DiscountProductListView(ProductListView):
    def get_queryset(self):
        return self.get_base_queryset().filter(old_price__gt=F("price"))
