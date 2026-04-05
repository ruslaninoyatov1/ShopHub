from rest_framework import serializers

from apps.categories.models import Category


class CategorySerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = (
            "id",
            "name",
            "slug",
            "icon",
            "is_active",
            "sort_order",
            "parent",
            "children",
        )

    def get_children(self, obj):
        queryset = obj.children.filter(is_active=True)
        return CategorySerializer(queryset, many=True).data

