import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, HostListener, inject, OnInit, PLATFORM_ID, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appImagePlaceHolder]'
})
export class ImagePlaceHolderDirective implements OnInit {

  private readonly element = inject(ElementRef)
  private readonly renderer2 = inject(Renderer2)
  private readonly platform = inject(PLATFORM_ID)


  currentElement = this.element.nativeElement as HTMLImageElement


  ngOnInit(): void {
    if (isPlatformBrowser(this.platform)) {
      const element = document.createElement('span')
      element.classList.add('absolute', 'inset-0', 'bg-gray-500')
      this.currentElement.after(element);
      this.renderer2.addClass(this.currentElement.parentElement, 'relative')
    }
  }

  @HostListener('load')
  onImageLoad() {
    this.currentElement.nextElementSibling?.remove()
  }

}


