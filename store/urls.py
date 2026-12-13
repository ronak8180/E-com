from django.urls import path
from . import views
urlpatterns = [
    path('product/', views.get_products),
    path('product/<int:id>/', views.get_product),
    path('categories/', views.get_categories),
]
