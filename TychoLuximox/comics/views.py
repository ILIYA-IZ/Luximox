from django.shortcuts import render, redirect
from comics.models import comic,pages,comments
# Create your views here.

def comics(request,id):
    try:
        c=comic.objects.get(name=id)
    except:
        return render(request,'main/main.html',{'page':'E404.html'})
    page=pages.objects.filter(comic=c)
    Comments=comments.objects.filter(comic=c)
    return render(request, 'main/main.html',{'page':'comikcs.html',
                                             'C':c,
                                             'pages':page,
                                             'comments':Comments})


def add(request):
    if request.method=='POST':
        a=request.POST['name']
        c=comic.objects.create(name=a,score=0)
        c.save()
        return  redirect('view/'+str(c.name))
    else:
        return render(request,'add.html',{'link':'comic/add'})

def AC(request,id):
    if request.method=='POST':
        a=request.POST['text']
        b=int(request.POST['score'])
        c=comic.objects.get(name=id)
        comments.objects.create(text=a,score=b,comic=c).save()
        l=len(comments.objects.filter(comic=c))
        c.score=((c.score*(l-1))+b)/l
        c.save()
        return redirect('/comic/view/'+id)
    else:
        return render(request,"add.html",{'link':'comic/AC/'+id})
