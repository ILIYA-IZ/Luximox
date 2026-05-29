from django.db import models

# Create your models here.

class Minigame(models.Model):
    name=models.CharField(max_length=100)
    info=models.CharField(max_length=1000)