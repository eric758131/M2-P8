import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {
    console.log('ApiService creado');
  }

  obtenerUsuarios(): Observable<any> {
    const url = `${this.apiUrl}/usuarios/`;
    console.log('Haciendo GET a:', url);
    return this.http.get(url);
  }

  obtenerPublicaciones(): Observable<any> {
    return this.http.get(`${this.apiUrl}/publicaciones/`);
  }

  crearPublicacion(datos: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/publicaciones/crear/`, datos);
  }

  actualizarPublicacion(id: number, datos: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/publicaciones/${id}/`, datos);
  }
}