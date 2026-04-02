import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../servicios/api';

@Component({
  selector: 'app-lista-publicaciones',
  templateUrl: './lista-publicaciones.html',
  styleUrls: ['./lista-publicaciones.css'],
  standalone: false
})
export class ListaPublicacionesComponent implements OnInit {
  publicaciones: any[] = [];
  cargando = true;
  error = '';

  constructor(private apiService: ApiService) {
    console.log('📌 ListaPublicacionesComponent constructor');
  }

  ngOnInit(): void {
    console.log('🚀 ListaPublicacionesComponent ngOnInit');
    this.cargarPublicaciones();
  }

  cargarPublicaciones(): void {
    this.cargando = true;
    console.log('📡 Llamando API de publicaciones...');
    this.apiService.obtenerPublicaciones().subscribe({
      next: (datos) => {
        console.log('✅ Publicaciones recibidas:', datos);
        this.publicaciones = datos;
        this.cargando = false;
      },
      error: (err) => {
        console.error('❌ Error al cargar publicaciones:', err);
        this.error = 'Error al cargar publicaciones: ' + (err.message || 'Error desconocido');
        this.cargando = false;
      }
    });
  }
}