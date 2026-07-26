import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { LoadingSpinnerComponent } from "../../../../shared/components/loading-spinner/loading-spinner.component";
import { RelatedProductsComponent } from "../../components/related-products/related-products.component";
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-products-details',
  imports: [LoadingSpinnerComponent, RelatedProductsComponent],
  templateUrl: './products-details.component.html',
  styleUrl: './products-details.component.css',
})
export class ProductsDetailsComponent {

  private readonly activatedRoute =inject(ActivatedRoute)
  public readonly productsService =inject(ProductsService)
  public readonly viewportScroller =inject(ViewportScroller)

  productId:string

  constructor(){
    this.productId =this.activatedRoute.snapshot.paramMap.get('id') !     //new
    // this.activatedRoute.snapshot.params['id'] //old

    this.activatedRoute.paramMap.subscribe({
      next:params =>{
        this.productId =params.get('id')!;
        this.getProductById()
        this.viewportScroller.scrollToPosition([0,0],{behavior:'smooth'})
      }
    })
  }

  getProductById() :void{
    this.productsService.getProductById(this.productId)

  }


}
