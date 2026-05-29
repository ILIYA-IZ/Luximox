from django.shortcuts import render,redirect
from django.contrib.auth.models import User,auth
from django.contrib.auth import authenticate


# Create your views here.
def register(request):
    return render(request,'account/register.html')

def signin(request):
    if request.method=='POST':
        a=request.POST['name']
        b=request.POST['password']
        c=User.objects.create_user(username=a,password=b)
        c.save()
        # auth.login(request,c)
        return redirect('/')
    else:
        return render(request,'register.html')

# ==================
def login(request):
    if request.method=='POST':
        a=request.POST['name']
        b=request.POST['password']
        c = authenticate(username=a, password=b)
        if c is not None:
            auth.login(request,c)
            return redirect('/', {'user': c})
        else:
            return render(request, 'register.html',{'error':'invalid'})
    else:
        return render(request,'register.html')

# ==================
def logout(request):
    auth.logout(request)
    return redirect('/')