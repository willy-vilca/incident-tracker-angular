import { Component } from '@angular/core';
type Producto = {
 id: number;
 nombre: string;
 precio: number;
 disponible: boolean;
};
@Component({
 selector: 'app-root',
 imports: [],
 templateUrl: './app.html',
 styleUrl: './app.css',
})
export class App {
 titulo = 'Catálogo Angular 22';
 productoSeleccionado: Producto | null = null;
 productos: Producto[] = [
 { id: 1, nombre: 'Laptop empresarial', precio: 2500, disponible: true },
 { id: 2, nombre: 'Monitor 24 pulgadas', precio: 680, disponible: true },
 { id: 3, nombre: 'Teclado mecánico', precio: 180, disponible: false },
 ];
 seleccionar(producto: Producto) {
 this.productoSeleccionado = producto;
 }

 //Agregar Validators.required y Validators.minLength al campo título.
}

