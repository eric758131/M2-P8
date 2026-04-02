import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../servicios/api';

@Component({
  selector: 'app-lista-usuarios',
  templateUrl: './lista-usuarios.html',
  styleUrls: ['./lista-usuarios.css'],
  standalone: false
})
export class ListaUsuariosComponent implements OnInit {
  usuarios: any[] = [];
  cargando = true;
  error = '';

  constructor(private apiService: ApiService) {
    console.log('📌 Constructor de ListaUsuariosComponent ejecutado');
  }

  ngOnInit(): void {
    console.log('🚀 ngOnInit de ListaUsuariosComponent ejecutado');
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    console.log('📡 Llamando a la API...');
    this.apiService.obtenerUsuarios().subscribe({
      next: (datos) => {
        console.log('✅ Datos recibidos:', datos);
        this.usuarios = datos;
        this.cargando = false;
      },
      error: (err) => {
        console.error('❌ Error:', err);
        this.error = 'Error al cargar usuarios: ' + err.message;
        this.cargando = false;
      }
    });
  }
}