from django.urls import path

from apps.categories.views import CategoryDetailView, CategoryListView


urlpatterns = [
    path("", CategoryListView.as_view(), name="category_list"),
    path("<slug:slug>/", CategoryDetailView.as_view(), name="category_detail"),
]

