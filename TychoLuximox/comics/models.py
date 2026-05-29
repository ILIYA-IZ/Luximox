from django.contrib.auth.models import User
from django.db import models

# Create your models here.
class comic(models.Model):
    name=models.CharField(max_length=100,null=None)
    score=models.IntegerField(null=None)

class comments(models.Model):
    text=models.CharField(max_length=500,null=None)
    score=models.IntegerField(null=None)
    comic=models.ForeignKey(comic,on_delete=models.CASCADE)
    date=models.DateField(auto_now_add=True)

class pages(models.Model):
    image=models.ImageField(upload_to='pages')
    p_number=models.IntegerField(null=None)
    comic=models.ForeignKey(comic,on_delete=models.CASCADE)