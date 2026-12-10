from rest_framework import serializers
from .models import Product,Catogeory


class  CategorySerilizer(serializers.ModelSerializer):
    class Meta:
        model=Catogeory
        fields='__all__'


class ProductSerilizer(serializers.ModelSerializer):
    category=CategorySerilizer(read_only=True)
    class Meta:
        model=Product
        fields='__all__'