from django.shortcuts import render
from .models import Product,Catogeory
from .serializers import ProductSerilizer,CategorySerilizer
from rest_framework.decorators import api_view
from rest_framework import status
from rest_framework.response import  Response


# Create your views here.

@api_view(['GET'])
def get_product(request):
    product=Product.objects.all()
    serializer=ProductSerilizer(product,many=True)
    return Response(serializer.data)


@api_view(['GET'])
def get_categories(request):
    catogeory=Catogeory.objects.all()
    serializer=CategorySerilizer(catogeory,many=True)
    return Response(serializer.data)