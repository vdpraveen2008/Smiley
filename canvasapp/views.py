from django.shortcuts import render


def drawing_app(request):
    return render(request, "canvasapp/index.html")
