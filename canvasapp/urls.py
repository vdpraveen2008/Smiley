from django.urls import path
from . import views

urlpatterns = [
    path("", views.drawing_app, name="drawing_app"),
]
