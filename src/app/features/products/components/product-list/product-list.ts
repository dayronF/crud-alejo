import { Component } from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product.model';
import { ProductCard } from "../product-card/product-card";

@Component({
   standalone: false,
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.scss'],
  
})
export class ProductList {

  constructor(private productService: ProductService) {}

  get products(): Product[] {
    return this.productService.getProducts();
  }

  eliminar(id: number): void {
    this.productService.deleteProduct(id);
  }
}