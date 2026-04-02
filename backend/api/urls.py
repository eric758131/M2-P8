from django.urls import path
from . import views

urlpatterns = [
    path('usuarios/', views.lista_usuarios, name='lista_usuarios'),
    path('usuarios/<int:id_usuario>/', views.detalle_usuario, name='detalle_usuario'),
    path('publicaciones/', views.lista_publicaciones, name='lista_publicaciones'),
    path('publicaciones/crear/', views.crear_publicacion, name='crear_publicacion'),
    path('publicaciones/<int:id_publicacion>/', views.actualizar_publicacion, name='actualizar_publicacion'),
]