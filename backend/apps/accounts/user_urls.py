from django.urls import path

from apps.accounts.views import AddressDetailView, AddressListCreateView, ChangePasswordView, MeView


urlpatterns = [
    path("me/", MeView.as_view(), name="me"),
    path("change-password/", ChangePasswordView.as_view(), name="change_password"),
    path("addresses/", AddressListCreateView.as_view(), name="address_list"),
    path("addresses/<int:pk>/", AddressDetailView.as_view(), name="address_detail"),
]
