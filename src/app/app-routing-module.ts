import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListarProductos } from './components/listar-productos/listar-productos';
import { CrearProducto } from './components/crear-producto/crear-producto';
import { ActualizarProducto } from './components/actualizar-producto/actualizar-producto';

const routes: Routes = [

  { path: '', component: ListarProductos },
  { path: 'listar productos', component: ListarProductos },
  { path: 'crear producto', component: CrearProducto },
  { path: 'actualizar producto/:id', component: ActualizarProducto },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
