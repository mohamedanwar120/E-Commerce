import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { paymentService } from '../../services/payment.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-payment-page',
  imports: [ReactiveFormsModule],
  templateUrl: './payment-page.component.html',
  styleUrl: './payment-page.component.css',
})
export class PaymentPageComponent {

  private readonly fb = inject(FormBuilder)
  private readonly paymentService = inject(paymentService)
  private readonly activatedRoute = inject(ActivatedRoute)

  userInfoForm!: FormGroup
  selectedMethod: 'cash' | 'online' = 'cash';
  cartId! :string

  constructor() {
    this.InitUserInfoForm(),
    this.getCartId()
  }

  getCartId() :void{
     this.cartId= this.activatedRoute.snapshot.paramMap.get('cartId') as string
  }
  InitUserInfoForm() {
    this.userInfoForm = this.fb.group({
      details: "details",
      phone: "01010700999",
      city: "Cairo"
    })
  }

  sendUserInfo(): void {
    switch (this.selectedMethod) {
      case 'cash': {
        this.payCashOrder()
        break
      }
      case 'online': {
        this.payOnlineOrder()
        break
      }
    }

  }

  payCashOrder(): void {
    this.paymentService.cashPayemnt(this.userInfoForm.value,this.cartId)

  }
  payOnlineOrder() :void{
    this.paymentService.onlinePayemnt(this.userInfoForm.value,this.cartId)

  }

}





