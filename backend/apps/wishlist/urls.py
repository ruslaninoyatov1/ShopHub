from django.urls import path

from apps.wishlist.views import WishlistListView, WishlistToggleView


urlpatterns = [
    path("", WishlistListView.as_view(), name="wishlist_list"),
    path("toggle/", WishlistToggleView.as_view(), name="wishlist_toggle"),
]

