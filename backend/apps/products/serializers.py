from rest_framework import serializers

from apps.products.models import Brand, Product, ProductImage, ProductSpecification, ProductVariant


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ("id", "name", "slug")


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ("id", "image", "is_main", "sort_order")


class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = ("id", "name", "value", "extra_price", "stock")


class ProductSpecificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductSpecification
        fields = ("id", "key", "value", "sort_order")


class ProductListSerializer(serializers.ModelSerializer):
    brand = BrandSerializer()
    main_image = serializers.SerializerMethodField()
    discount_percentage = serializers.IntegerField(read_only=True)

    class Meta:
        model = Product
        fields = (
            "id",
            "name",
            "slug",
            "price",
            "old_price",
            "discount_percentage",
            "stock",
            "short_description",
            "brand",
            "main_image",
            "is_featured",
        )

    def get_main_image(self, obj):
        image = obj.images.filter(is_main=True).first() or obj.images.first()
        return image.image.url if image and image.image else None


class ProductDetailSerializer(serializers.ModelSerializer):
    brand = BrandSerializer()
    images = ProductImageSerializer(many=True)
    variants = ProductVariantSerializer(many=True)
    specifications = ProductSpecificationSerializer(many=True)
    category_name = serializers.CharField(source="category.name", read_only=True)
    discount_percentage = serializers.IntegerField(read_only=True)

    class Meta:
        model = Product
        fields = (
            "id",
            "name",
            "slug",
            "price",
            "old_price",
            "discount_percentage",
            "stock",
            "short_description",
            "description",
            "brand",
            "category",
            "category_name",
            "images",
            "variants",
            "specifications",
            "rating_avg",
            "review_count",
            "is_featured",
            "created_at",
        )

