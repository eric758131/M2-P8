from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .servicios import ServicioAPIExterna

servicio = ServicioAPIExterna()

@api_view(['GET'])
def lista_usuarios(request):
    """Endpoint que consume GET de API externa"""
    try:
        usuarios = servicio.obtener_usuarios()
        return Response(usuarios, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
def detalle_usuario(request, id_usuario):
    """Endpoint que consume GET de usuario específico"""
    try:
        usuario = servicio.obtener_usuario(id_usuario)
        return Response(usuario, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
def lista_publicaciones(request):
    """Endpoint que consume GET de publicaciones"""
    try:
        publicaciones = servicio.obtener_publicaciones()
        return Response(publicaciones, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
def crear_publicacion(request):
    """Endpoint que consume POST de API externa"""
    try:
        titulo = request.data.get('titulo')
        cuerpo = request.data.get('cuerpo')
        usuario_id = request.data.get('usuario_id')
        
        if not titulo or not cuerpo or not usuario_id:
            return Response(
                {'error': 'Faltan datos: titulo, cuerpo, usuario_id'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        resultado = servicio.crear_publicacion(titulo, cuerpo, usuario_id)
        return Response(resultado, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['PUT'])
def actualizar_publicacion(request, id_publicacion):
    """Endpoint que consume PUT de API externa"""
    try:
        titulo = request.data.get('titulo')
        cuerpo = request.data.get('cuerpo')
        
        if not titulo or not cuerpo:
            return Response(
                {'error': 'Faltan datos: titulo, cuerpo'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        resultado = servicio.actualizar_publicacion(id_publicacion, titulo, cuerpo)
        return Response(resultado, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)