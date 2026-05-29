from django.conf.urls import url
from . import views


urlpatterns = [
    url('view/<id>',views.comics),
    url('add', views.add),
    url('AC/<id>', views.AC),
]
