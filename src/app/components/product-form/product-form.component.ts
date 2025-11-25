import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent {
 name: string = '';
  price: number | null = null;

  @Output() productCreated = new EventEmitter<Product>();

  addProduct() {
    if (!this.name || this.price === null) return;

    const newProduct: Product = {
      id: Date.now(),
      name: this.name,
      price: this.price
    };

    this.productCreated.emit(newProduct);

    // limpiar formulario
    this.name = '';
    this.price = null;
  }
}
