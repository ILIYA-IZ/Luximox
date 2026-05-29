from django.conf.urls import url
from . import views

urlpatterns = [
    url('register',views.register),
    url('signin', views.signin),
    url('login', views.login),
    url('logout',views.logout)
]