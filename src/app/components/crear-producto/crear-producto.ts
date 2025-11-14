import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ProductosService } from '../../services/productos-service';

@Component({
  selector: 'app-crear-producto',
  standalone: false,
  templateUrl: './crear-producto.html',
  styleUrl: './crear-producto.css'
})
export class CrearProducto {

  enviandoDatos: boolean = false;
  formulario: FormGroup;
  archivo: File | null;
  imagen: string | ArrayBuffer | null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar,
    private service: ProductosService
  ) { }

  archivoSelecionado(event: any) {
    this.archivo = event.target.files[0];
    this.imagenPrevia();
  }


  imagenPrevia() {
    const reader = new FileReader();
    reader.onload = () => {
      this.imagen = reader.result;
    }
    reader.readAsDataURL(this.archivo);
  }


  ngOnInit(): void{
    this.formulario = this.fb.group({
      nombre: [null, [Validators.required]],
      precio: [null, [Validators.required]],
      descripcion: [null, [Validators.required]],
    });

  }

  crear(): void {
  if (this.formulario.valid) {
    const formData: FormData = new FormData();
    formData.append('img', this.archivo);
    formData.append('nombre', this.formulario.get('nombre').value);
    formData.append('descripcion', this.formulario.get('descripcion').value);
    formData.append('precio', this.formulario.get('precio').value);

    this.service.crear(formData).subscribe((exito: boolean) => {
      if (exito) { // Ahora esperamos un booleano directamente
        this.snackBar.open('Se ha creado con éxito el producto', 'Cerrar', { 
          duration: 5000 
        });
        this.router.navigateByUrl('listar productos');
      } else {
        this.snackBar.open('Error al crear el producto', 'Cerrar', { 
          duration: 5000 
        });
      }
    }, error => {
      this.snackBar.open('Error en la solicitud: ' + error.message, 'Cerrar', { 
        duration: 5000 
      });
    });
  } else {
    for (const i in this.formulario.controls) {
      this.formulario.controls[i].markAsDirty();
      this.formulario.controls[i].updateValueAndValidity();
    }
  }
}

}
