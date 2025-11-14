import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductosService } from '../../services/productos-service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-listar-productos',
  standalone: false,
  templateUrl: './listar-productos.html',
  styleUrl: './listar-productos.css'
})
export class ListarProductos {

  productos: any[] = [];
  formularioDeBusqueda!: FormGroup;

  constructor (private service: ProductosService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ){}

  ngOnInit(){
    
    this.recuperarTodosLosProductos();

  }

  recuperarTodosLosProductos(){
    this.productos = [];
    this.service.recuperarTodos().subscribe(res =>{
      res.forEach(element => {
        element.processedImg = 'data:image/jpeg;base64,'+ element.byteImg;
        this.productos.push(element);
        console.log(this.productos)
      });
    })
  }

  borrar(productId:any){
    this.service.borrar(productId).subscribe(res =>{
      if(res.body == null){
        this.snackBar.open('El Producto Fue Eliminado Correctamente',"close",{
          duration:5000
        });
        this.recuperarTodosLosProductos();
      }else{
        this.snackBar.open(res.message, "close",
          {duration:5000,
            panelClass: "error-snackbar"
          }
        )
      }
    })
  }


}
