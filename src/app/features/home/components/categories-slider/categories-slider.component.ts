import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Component, inject } from '@angular/core';
import { CategoriesService } from '../../../categories/services/categories.service';

@Component({
  selector: 'app-categories-slider',
  standalone:true,
  imports: [CarouselModule],
  templateUrl: './categories-slider.component.html',
  styleUrl: './categories-slider.component.css',
})
export class CategoriesSliderComponent {

  public readonly categoriesService = inject(CategoriesService)

  ngOnInit(): void {
    this.getAllCategories()
  }

  getAllCategories() :void{
    this.categoriesService.GetAllCategories()
  }
    customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    autoplay:true,
    autoplaySpeed:1450,
    autoplayTimeout:1500,
    slideTransition:'linear',
    navText: ['', ''],
    responsive: {
      0: {
        items: 2
      }, 
      400: {
        items: 4
      },
      740: {
        items: 6
      },
      940: {
        items: 8
      }
    },
    nav: true
  }
}
