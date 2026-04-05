from django.urls import path

from apps.cart.views import CartAddItemView, CartDetailView, CartItemDetailView


urlpatterns = [
    path("", CartDetailView.as_view(), name="cart_detail"),
    path("add/", CartAddItemView.as_view(), name="cart_add"),
    path("item/<int:pk>/", CartItemDetailView.as_view(), name="cart_item_detail"),
]
