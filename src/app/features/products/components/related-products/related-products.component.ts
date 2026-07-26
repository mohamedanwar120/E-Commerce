import { Component, inject } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { SectionHeaderComponent } from "../../../../shared/components/section-header/section-header.component";
import { LoadingSpinnerComponent } from "../../../../shared/components/loading-spinner/loading-spinner.component";
import { CartProductsComponent } from "../cart-products/cart-products.component";

@Component({
  selector: 'app-related-products',
  imports: [SectionHeaderComponent, LoadingSpinnerComponent, CartProductsComponent],
  templateUrl: './related-products.component.html',
  styleUrl: './related-products.component.css',
})
export class RelatedProductsComponent {

    public readonly productsService = inject(ProductsService)

  ngOnInit(): void {
    this.GetAllProducts()
  }

  GetAllProducts() :void{
    this.productsService.getAllProducts()
  }
}
