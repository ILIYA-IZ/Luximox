from django.contrib import admin

# Register your models here.
from comics.models import comic,comments

admin.site.register(comic)
admin.site.register(comments)