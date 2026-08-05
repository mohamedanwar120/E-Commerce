import { CartService } from './../../../cart/services/cart.service';
import { Component, inject, Input } from '@angular/core';
import { allProducts } from '../../../home/interfaces/IAllProductsResponse';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { HttpErrorResponse } from '@angular/common/http';
import {  ICartResponse } from '../../../cart/interfaces/ICartResponse';
import { ImagePlaceHolderDirective } from '../../../../shared/directives/image-place-holder.directive';

@Component({
  selector: 'app-cart-products',
  imports: [RouterLink,ImagePlaceHolderDirective],
  templateUrl: './cart-products.component.html',
  styleUrl: './cart-products.component.css',
})
export class CartProductsComponent {

  public readonly cartService = inject(CartService)
  public readonly toastrService = inject(ToastrService)
  isLoading = false

  @Input({ required: true }) prod!: allProducts

  addToCart(productId: string): void {
    this.isLoading = true

    this.cartService.addToCart(productId).subscribe({
      next: (response) => {
        this.handelSuccessResponse(response)
      }
      , error: (error: HttpErrorResponse) => {
        this.handelErrorResponse()
      },
    });
  }

  handelSuccessResponse(response: ICartResponse): void {
    this.cartService.numOfCartItems.set(response.numOfCartItems)
    this.isLoading = false
    this.toastrService.success('Product added Successfuly! <i class="fas fa-heart"></i>', undefined,
      { enableHtml: true, positionClass: 'toast-bottom-right' }
    );
  }


  handelErrorResponse(): void {
    this.toastrService.error('fail to add product');
  }

  
}




