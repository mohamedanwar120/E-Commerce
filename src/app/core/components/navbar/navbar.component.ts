import { Component, inject, Input, PLATFORM_ID } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth.service';
import { CartService } from '../../../features/cart/services/cart.service';
import { AsyncPipe, isPlatformBrowser } from '@angular/common';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {

  private readonly authService = inject(AuthService)
  public readonly cartService = inject(CartService)
  private readonly platform = inject(PLATFORM_ID);

  numOfCartItems = this.cartService.numOfCartItems

  @Input() isLogin = false;

  logOut(): void {
    this.authService.logOut()
  }


  ngOnInit(): void {
    if (this.isLogin && isPlatformBrowser(this.platform)) {
      this.cartService.gerCart()
    }
  }

isMenuOpen = false;

toggleMenu(): void {
  this.isMenuOpen = !this.isMenuOpen;
}

closeMenu(): void {
  this.isMenuOpen = false;
}
}
