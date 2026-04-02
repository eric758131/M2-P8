import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../servicios/api';

@Component({
  selector: 'app-crear-publicacion',
  templateUrl: './crear-publicacion.html',
  styleUrls: ['./crear-publicacion.css'],
  standalone: false
})
export class CrearPublicacionComponent {
  publicacion = {
    titulo: '',
    cuerpo: '',
    usuario_id: 1
  };
  
  mensaje = '';
  error = '';
  enviando = false;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {
    console.log('📌 CrearPublicacionComponent constructor');
  }

  enviarPublicacion(): void {
    // Validar que los campos no estén vacíos
    if (!this.publicacion.titulo.trim() || !this.publicacion.cuerpo.trim()) {
      this.error = 'Por favor, completa todos los campos';
      setTimeout(() => {
        this.error = '';
      }, 3000);
      return;
    }

    this.enviando = true;
    this.mensaje = '';
    this.error = '';
    
    console.log('📡 Enviando publicación:', this.publicacion);
    
    this.apiService.crearPublicacion(this.publicacion).subscribe({
      next: (respuesta) => {
        console.log('✅ Publicación creada:', respuesta);
        this.mensaje = '¡Publicación creada exitosamente! Redirigiendo...';
        
        // Limpiar formulario
        this.publicacion = { 
          titulo: '', 
          cuerpo: '', 
          usuario_id: 1 
        };
        this.enviando = false;
        
        // Redirigir a la lista de publicaciones después de 2 segundos
        setTimeout(() => {
          this.router.navigate(['/publicaciones']);
        }, 2000);
      },
      error: (err) => {
        console.error('❌ Error al crear publicación:', err);
        this.error = 'Error al crear la publicación. Verifica que el servidor esté corriendo.';
        this.enviando = false;
        
        // Ocultar error después de 3 segundos
        setTimeout(() => {
          this.error = '';
        }, 3000);
      }
    });
  }

  limpiarFormulario(): void {
    this.publicacion = {
      titulo: '',
      cuerpo: '',
      usuario_id: 1
    };
    this.mensaje = '';
    this.error = '';
    console.log('🧹 Formulario limpiado');
  }
}