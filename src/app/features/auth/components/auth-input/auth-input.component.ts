import { Component, forwardRef, Input, input } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { SvgIconComponent } from 'angular-svg-icon';

@Component({
  selector: 'app-auth-input',
  imports: [SvgIconComponent],
  templateUrl: './auth-input.component.html',
  styleUrl: './auth-input.component.css',
  providers:[
    {
      provide:NG_VALUE_ACCESSOR,
      useExisting: forwardRef(()=> AuthInputComponent),
      multi:true,
    }
  ]
})
export class AuthInputComponent  implements ControlValueAccessor{

  @Input() control:AbstractControl |null =null
  @Input() group : FormGroup |null =null
  @Input() type =''
  @Input() id =''
  @Input() calss =''
  @Input() placeholder =''
  @Input() label =''

  value =''
  disabled =false
  onChange =(value:string) =>{}
  onTouched =() =>{}

  writeValue(obj: any): void {
    this.value =obj ?? ''
  }
  registerOnChange(fn: any): void {
    this.onChange = fn
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn
  }
  setDisabledState?(isDisabled: boolean): void {
    this.disabled =isDisabled
  }

}
