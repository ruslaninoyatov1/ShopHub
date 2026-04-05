from django.urls import path

from apps.orders.views import OrderCreateView, OrderDetailView, OrderListView


urlpatterns = [
    path("create/", OrderCreateView.as_view(), name="order_create"),
    path("", OrderListView.as_view(), name="order_list"),
    path("<int:pk>/", OrderDetailView.as_view(), name="order_detail"),
]

