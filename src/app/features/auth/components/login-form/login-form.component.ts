import { STORED_KEYS } from './../../../../core/constants/StoredKeys';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { interval, take } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { SvgIconComponent } from 'angular-svg-icon';
import { AuthInputComponent } from "../auth-input/auth-input.component";
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, AuthInputComponent],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css',
})
export class LoginFormComponent {


  // inject Services
  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)
  private readonly fb = inject(FormBuilder)

  // variables
  errorMessage = ''
  successMessage = ''
  isLoading = false
  redirectCounter = 5
  loginForm !: FormGroup;
  isShowPassword = false

  constructor() {
    this.initLoginForm()
  }

  initLoginForm(): void {
    this.loginForm = this.fb.group({
      email: ['routeC46@gmail.com'],
      password: ['Mo55322167']
    })
  }

  sumitData(): void {
    if (this.isLoading) return;

    this.loginForm.markAllAsTouched();
    this.errorMessage = ''
    this.successMessage = ''

    if (this.loginForm.valid) {
      this.isLoading = true
      this.authService.login(this.loginForm.value).subscribe({
        next: (response) => {
          
          this.successMessage = 'Login successfully !'
          this.isLoading = false

          // set token
          const token = response.token;
          localStorage.setItem(STORED_KEYS.USER_TOKEN,response.token)
          this.authService.decodeToken(token)
          
          // navigate
          interval(1000)
            .pipe(take(5)) 
            .subscribe(() => {
              --this.redirectCounter;
              if (this.redirectCounter === 0) {
                this.router.navigateByUrl('/home')
              }
            });

        }
        , error: (error: HttpErrorResponse) => {
          this.errorMessage = error.error.message
          this.isLoading = false;

        }
      })
    }
  }


}
