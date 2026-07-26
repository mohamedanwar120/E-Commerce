import { MainSliderComponent } from './../../components/main-slider/main-slider.component';
import { Component } from '@angular/core';
import { HomeProductsComponent } from '../../components/home-products/home-products.component';
import { CategoriesSliderComponent } from '../../components/categories-slider/categories-slider.component';

@Component({
  selector: 'app-home-page',
  imports: [MainSliderComponent,HomeProductsComponent,CategoriesSliderComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent {

}
