import { Component, inject, Input, PLATFORM_ID } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth.service';
import { CartService } from '../../../features/cart/services/cart.service';
import { AsyncPipe, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive,AsyncPipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {

  private readonly authService =inject(AuthService)
  public readonly cartService =inject(CartService)
   private readonly platformId = inject(PLATFORM_ID);

  @Input() isLogin=false;

  logOut() :void{
    this.authService.logOut()
  }

    ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) { 
      this.cartService.gerCart();
    }
  }
  // ngOnInit():void{
  //   this.cartService.gerCart()
  // }
}
