import { APP_APIS } from './../../../core/constants/App-apis';
import { Injectable, signal } from '@angular/core';
import { allProducts, IAllProductsResponse } from '../../home/interfaces/IAllProductsResponse';
import { BaseHttp } from '../../../core/services/utilities/base-http.service';


@Injectable({
  providedIn: 'root',
})
export class ProductsService  extends BaseHttp{
  
  allProducts = signal<allProducts[] | null>(null);
  productDetails!:allProducts;
  totalProducts=0

  getAllProducts(page = 1,limit = 8):void{
    this.http.get<IAllProductsResponse>
    ( APP_APIS.PRODUCTS.allProducts + `?page=${page}&limit=${limit}`).subscribe((response) => {
      
      this.allProducts.set(response.data)
      this.totalProducts=response.results
    })
  }

  getProductById(productId:string){
    return this.http.get<{data:allProducts}>(APP_APIS.PRODUCTS.allProducts + `/${productId}`).subscribe({
      next:(response) =>{
        this.productDetails =response.data;

      }
    })
  }

}
