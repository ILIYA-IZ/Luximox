from django.shortcuts import render
import random
from minigames.models import Minigame
# Create your views here.

def BattleRattle(request):
    return render(request,'games/BattleRattle.html')


# def Planethunter(request):
#     return render(request,'games/planethunter.html')

def gameI(request):
    m=Minigame.objects.create(name="s")
    m.save()
    return render(request,'games/game1.html')

