import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ListarProductos } from './components/listar-productos/listar-productos';
import { CrearProducto } from './components/crear-producto/crear-producto';
import { ActualizarProducto } from './components/actualizar-producto/actualizar-producto';
import { DemoAngularMaterialModule } from '../DemoAngularMaterialModel';

@NgModule({
  declarations: [
    App,
    ListarProductos,
    CrearProducto,
    ActualizarProducto
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DemoAngularMaterialModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
