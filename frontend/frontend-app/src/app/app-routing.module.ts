import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaUsuariosComponent } from './componentes/lista-usuarios/lista-usuarios';
import { ListaPublicacionesComponent } from './componentes/lista-publicaciones/lista-publicaciones';
import { CrearPublicacionComponent } from './componentes/crear-publicacion/crear-publicacion';

const routes: Routes = [
  { path: '', redirectTo: '/usuarios', pathMatch: 'full' },  // Redirige a usuarios
  { path: 'usuarios', component: ListaUsuariosComponent },
  { path: 'publicaciones', component: ListaPublicacionesComponent },
  { path: 'crear', component: CrearPublicacionComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }