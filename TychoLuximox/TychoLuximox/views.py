from django.shortcuts import render,redirect


def home(request):
    return render(request,'home/main.html',{'page':'home/Archive.html',
                                            'games':{'game'}
                                            })