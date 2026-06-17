import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  categories;
  year = new Date().getFullYear();
  subscribed = false;

  constructor(private productService: ProductService) {
    this.categories = this.productService.getCategories();
  }

  onSubscribe(event: Event): void {
    event.preventDefault();
    this.subscribed = true;
  }
}
