import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../enviroment';

  const URL = environment.URL;

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  
  constructor(private http: HttpClient) { }

  crear(ProductoDto: any): Observable<any> {
    return this.http.post<boolean>(URL + "crearProducto", ProductoDto/*, {
      headers: this.createAuthorizationHeader(),
    }*/)
  }

  actualizar(ProductoDto: any): Observable<any> {
    return this.http.put(URL + "actualizarProducto", ProductoDto/* {
        headers: this.createAuthorizationHeader(),
      }*/)
  }

  borrar(idProducto: any): Observable<any> {
    return this.http.delete(`${URL}borrarProducto/${idProducto}`, /* {
    headers: this.createAuthorizationHeader(),
  }*/);
  }

  recuperarTodos(): Observable<any> {
    return this.http.get<any[]>(URL + "recuperarProductos",/* {
        headers: this.createAuthorizationHeader(),
      }*/)
  }

  recuperarPorId(idProducto:any): Observable<any> {
      return this.http.get<any[]>(`${URL}recuperarProductoPorId/${idProducto}`,/* {
          headers: this.createAuthorizationHeader(),
        }*/)
    }

  /*
    private createAuthorizationHeader(): HttpHeaders {
      return new HttpHeaders().set(
        "Authorization", "Bearer " + UsuarioLocalStorageService.recuperarToken()
      )
    }
  */

}
