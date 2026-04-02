import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app';
import { ListaUsuariosComponent } from './componentes/lista-usuarios/lista-usuarios';
import { ListaPublicacionesComponent } from './componentes/lista-publicaciones/lista-publicaciones';
import { CrearPublicacionComponent } from './componentes/crear-publicacion/crear-publicacion';

@NgModule({
  declarations: [
    AppComponent,
    ListaUsuariosComponent,
    ListaPublicacionesComponent,
    CrearPublicacionComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }