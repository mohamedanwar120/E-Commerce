import { allProducts } from './../../interfaces/IAllProductsResponse';
import { Component, inject, OnInit } from '@angular/core';
import { CartProductsComponent } from "../../../products/components/cart-products/cart-products.component";
import { SectionHeaderComponent } from "../../../../shared/components/section-header/section-header.component";
import { LoadingSpinnerComponent } from "../../../../shared/components/loading-spinner/loading-spinner.component";
import { ProductsService } from '../../../products/services/products.service';

@Component({
  selector: 'app-home-products',
  imports: [CartProductsComponent, SectionHeaderComponent, LoadingSpinnerComponent],
  templateUrl: './home-products.component.html',
  styleUrl: './home-products.component.css',
})
export class HomeProductsComponent implements OnInit {

  public readonly productsService = inject(ProductsService)
  
  allProducts =this.productsService.allProducts

  ngOnInit(): void {
    this.GetAllProducts()
  }

  GetAllProducts() :void{
    this.productsService.getAllProducts()
  }
}
