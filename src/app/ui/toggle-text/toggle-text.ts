import { Component, forwardRef, Input, OnInit } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { InputEnabled } from '../../interfaces';
import { BaseToggle } from '../base-toggle';
import { ToggleContainer } from '../toggle-container/toggle-container';

@Component({
  selector: 'toggle-text',
  imports: [FormsModule, ToggleContainer],
  templateUrl: './toggle-text.html',
  styleUrl: './toggle-text.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleText),
      multi: true
    }
  ]
})
export class ToggleText extends BaseToggle {
  value?: InputEnabled = { input: '', enabled: true };
  
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    
    if(this.value) {
      this.value.input = input.value;
    }
    this.onChange(this.value);
    this.onTouched();
  }

}
