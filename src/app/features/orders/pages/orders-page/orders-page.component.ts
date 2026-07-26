import { Component, inject, OnInit } from '@angular/core';
import { OrdersService } from '../../services/order.service';
import { DatePipe, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-orders-page',
  imports: [DatePipe,TitleCasePipe],
  templateUrl: './orders-page.component.html',
  styleUrl: './orders-page.component.css',
})
export class OrdersPageComponent implements OnInit {

  public readonly ordersService =inject(OrdersService)

  ngOnInit() :void{
    this.getUserOrders()
  }

  getUserOrders() :void{
    this.ordersService.getUserOrders()
  }
}
