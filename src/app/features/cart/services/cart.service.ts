import { Injectable } from '@angular/core';
import { BaseHttp } from '../../../core/services/utilities/base-http.service';
import { APP_APIS } from '../../../core/constants/App-apis';
import { CartDetails ,ICartResponse} from '../interfaces/ICartResponse';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class CartService extends BaseHttp {
  userCart! :CartDetails;
  numOfCartItems= new BehaviorSubject<number>(0);

  gerCart(){
    this.http.get<ICartResponse>(APP_APIS.CART.data ,

    ).subscribe({
      next:response =>{
        this.userCart=response.data;
        this.numOfCartItems.next(response.numOfCartItems);
      },
      error: (error) => {},
    })

  }


  addToCart(productId :string){
  
    return this.http.post<ICartResponse>(APP_APIS.CART.data,{
      productId:productId,
    },)
  }

  updateCart(count:number,productId:string){
    this.http.put<ICartResponse>(`${APP_APIS.CART.data}/${productId}`,{
      count:count
    },
  ).subscribe({
      next:response =>{
        this.userCart =response.data
      }
    })
  }

  deleteCartProduct(productId:string):void{
    this.http.delete<ICartResponse>(`${APP_APIS.CART.data}/${productId}`,

    ).subscribe({ 
      next:response =>{
        this.userCart =response.data
      }
    })
  }

  clearCart(){
    this.http.delete(APP_APIS.CART.data ,

    ).subscribe({
      next:(response) =>{
        this.userCart.products= []
      }
    })
  }
}
