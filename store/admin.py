from django.contrib import admin
from .models import Product,UserProfile,Catogeory,Order,OrderItem

# Register your models here.

admin.site.register(Product)
admin.site.register(UserProfile)
admin.site.register(Catogeory)
admin.site.register(Order)
admin.site.register(OrderItem)
