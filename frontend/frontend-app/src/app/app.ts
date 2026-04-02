import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: false  // ← Debe tener esta línea
})
export class AppComponent {
  title = 'frontend-app';
  
  constructor() {
    console.log('📌 AppComponent iniciado');
  }
}
