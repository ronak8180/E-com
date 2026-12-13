
from django.shortcuts import render
from .models import Product, Catogeory
from .serializers import ProductSerilizer, CategorySerilizer
from rest_framework.decorators import api_view
from rest_framework.response import Response


# Get all products
@api_view(['GET'])
def get_products(request):
    products = Product.objects.all()

    serializer = ProductSerilizer(
        products,
        many=True,
        context={'request': request}
    )

    return Response(serializer.data)


# Get all categories
@api_view(['GET'])
def get_categories(request):
    categories = Catogeory.objects.all()

    serializer = CategorySerilizer(categories, many=True)

    return Response(serializer.data)


# Get single product using ID
@api_view(['GET'])
def get_product(request, id):
    try:
        product = Product.objects.get(id=id)

        serializer = ProductSerilizer(
            product,
            context={'request': request}
        )

        return Response(serializer.data)

    except Product.DoesNotExist:
        return Response(
            {'error': 'Product not found'},
            status=404
        )
