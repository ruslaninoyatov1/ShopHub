from rest_framework import generics

from apps.banners.models import Banner
from apps.banners.serializers import BannerSerializer


class BannerListView(generics.ListAPIView):
    serializer_class = BannerSerializer

    def get_queryset(self):
        return Banner.objects.filter(is_active=True)

