import { allProducts } from './../../../home/interfaces/IAllProductsResponse';
import { Component, inject, OnInit } from '@angular/core';
import { CartProductsComponent } from '../../components/cart-products/cart-products.component';
import { SectionHeaderComponent } from "../../../../shared/components/section-header/section-header.component";
import { LoadingSpinnerComponent } from "../../../../shared/components/loading-spinner/loading-spinner.component";
import { ProductsService } from '../../services/products.service';
import {NgxPaginationModule} from 'ngx-pagination'; 
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextUpperCasePipe } from '../../../../shared/pipes/text.Uppercase.pipe';
import { FilterPipe } from '../../../../shared/pipes/filter.pipe';

@Component({
  selector: 'app-products-page',
  imports: [CartProductsComponent,
     SectionHeaderComponent, 
     LoadingSpinnerComponent,
     NgxPaginationModule,
     FormsModule,
     TextUpperCasePipe,
     FilterPipe
    ],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.css',
})
export class ProductsPageComponent implements OnInit {

  public readonly productsService =inject(ProductsService)


  //include all the navigation control
  public readonly router =inject(Router)
  public readonly activatedRoute =inject(ActivatedRoute)
  public readonly viewportScroller =inject(ViewportScroller)

  allProducts =this.productsService.allProducts

  page=1
  limit=20
  searchText=''

  constructor(){
    const page = +this.activatedRoute.snapshot.queryParamMap.get('page')!;
    this.page =page ? page :1
    
  }

  ngOnInit(): void {
    this.getAllProducts()
  }

  getAllProducts():void{
    this.productsService.getAllProducts(this.page, this.limit)
  }

  pageChanged($event:number) :void{
    this.page=$event;    
    this.getAllProducts() 

    this.viewportScroller.scrollToPosition([0,0],{
      behavior:'smooth',
    })

    this.router.navigate([],{
      queryParams:{
        page:this.page,
      },
     })
  }
}
