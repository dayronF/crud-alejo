import { Component } from '@angular/core';
import { ProductService } from '../../services/product';

@Component({
  standalone: false,
  selector: 'app-product-form',
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.scss']
})
export class ProductForm {

  nombre: string = '';
  precio: number = 0;

  constructor(private productService: ProductService) {}

  crear(): void {
    this.productService.createProduct(this.nombre, this.precio);
    this.nombre = '';
    this.precio = 0;
  }
}