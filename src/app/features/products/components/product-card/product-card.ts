import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
   standalone: false,
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss']
})
export class ProductCard {

  @Input() product!: Product;
  @Output() onDelete = new EventEmitter<number>();

  eliminar(): void {
    this.onDelete.emit(this.product.id);
  }
}