import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { interval, take } from 'rxjs';
import { AuthInputComponent } from "../auth-input/auth-input.component";

@Component({
  selector: 'app-register-form',
  imports: [ReactiveFormsModule, AuthInputComponent],
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.css',
})
export class RegisterFormComponent {
  // inject Services
  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)
  private readonly fb = inject(FormBuilder)

  // variables
  errorMessage = ''
  successMessage = ''
  isLoading = false
  redirectCounter = 5
  registerForm !:FormGroup

  constructor(){
    this.initRegisterForm();
  }

  initRegisterForm() :void{
    this.registerForm = this.fb.group(
    {
    name:['mohamed', [Validators.required, Validators.minLength(5), Validators.maxLength(20)]],
    email:['routeC46@gmail.com', [Validators.required, Validators.email]],
    password:['Mo55322167', [Validators.required, Validators.pattern(/^[A-Z][a-z][0-9]{8,}$/)]],
    rePassword:['Mo55322167', [Validators.required, Validators.pattern(/^[A-Z][a-z][0-9]{8,}$/)]],
    phone:['01555322167', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
  },
  {validators: this.passwordMissMatch })
  }



  passwordMissMatch(registerForm: AbstractControl) {
    const password = registerForm.get('password')?.value
    const rePassword = registerForm.get('rePassword')?.value

    if (password === rePassword) {
      return null
    } else {
      return { passwordMissMatch: true }
    }
  }

  sumitData(): void {
    if (this.isLoading) return;

    this.registerForm.markAllAsTouched();
    this.errorMessage = ''
    this.successMessage = ''



    if (this.registerForm.valid) {
      this.isLoading = true
      this.authService.singup(this.registerForm.value).subscribe({
        next: (response) => {
          this.successMessage = 'Account created successfully !'
          this.isLoading = false

          interval(1000)
            .pipe(take(5))
            .subscribe(() => {
              --this.redirectCounter;
              if (this.redirectCounter === 0) {
                this.router.navigateByUrl('/login')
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
