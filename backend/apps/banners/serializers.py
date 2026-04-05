from rest_framework import serializers

from apps.banners.models import Banner


class BannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Banner
        fields = (
            "id",
            "title",
            "subtitle",
            "image",
            "button_text",
            "button_link",
            "is_active",
            "order",
        )

