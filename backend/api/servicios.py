import requests
from django.conf import settings

class ServicioAPIExterna:
    """
    Servicio para consumir la API externa de JSONPlaceholder
    """
    
    def __init__(self):
        self.base_url = settings.API_URL
    
    def obtener_usuarios(self):
        """GET - Obtener todos los usuarios"""
        url = f"{self.base_url}/users"
        respuesta = requests.get(url)
        return respuesta.json()
    
    def obtener_usuario(self, id_usuario):
        """GET - Obtener un usuario específico"""
        url = f"{self.base_url}/users/{id_usuario}"
        respuesta = requests.get(url)
        return respuesta.json()
    
    def obtener_publicaciones(self):
        """GET - Obtener todas las publicaciones"""
        url = f"{self.base_url}/posts"
        respuesta = requests.get(url)
        return respuesta.json()
    
    def crear_publicacion(self, titulo, cuerpo, usuario_id):
        """POST - Crear una nueva publicación"""
        url = f"{self.base_url}/posts"
        datos = {
            "title": titulo,
            "body": cuerpo,
            "userId": usuario_id
        }
        respuesta = requests.post(url, json=datos)
        return respuesta.json()
    
    def actualizar_publicacion(self, id_publicacion, titulo, cuerpo):
        """PUT - Actualizar una publicación"""
        url = f"{self.base_url}/posts/{id_publicacion}"
        datos = {
            "title": titulo,
            "body": cuerpo
        }
        respuesta = requests.put(url, json=datos)
        return respuesta.json()