import { Component, forwardRef, Input, OnInit } from '@angular/core';
import { ToggleContainer } from '../toggle-container/toggle-container';
import { BaseToggle } from '../base-toggle';
import { InputEnabled } from '../../interfaces';
import { NG_VALUE_ACCESSOR } from '@angular/forms';


export type CheckboxKeyValue = { key: string, value: string}

@Component({
  selector: 'toggle-checkboxes',
  imports: [ToggleContainer],
  templateUrl: './toggle-checkboxes.html',
  styleUrl: './toggle-checkboxes.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleCheckboxes),
      multi: true
    }
  ]
})
export class ToggleCheckboxes extends BaseToggle {
  @Input() checkboxes: CheckboxKeyValue[] = [];
  override value?: InputEnabled = { input: [] as string[], enabled: false };
  tempCheckboxes: CheckboxKeyValue[] = [];


  onCheckboxChange(event: Event, input: CheckboxKeyValue): void {
    const checkbox = event.target as HTMLInputElement;

    if(checkbox.checked) {
      this.tempCheckboxes.push(input);
    } else {
      this.tempCheckboxes = this.tempCheckboxes.filter((item: CheckboxKeyValue) => item.key !== input.key);
    }

    if(this.value) {
      this.value.input = this.tempCheckboxes.map(item => item.value);
    }
    
    this.onChange(this.value);
    this.onTouched();
  }

  override writeValue(value: any): void {
    this.value = value;
    this.tempCheckboxes = this.checkboxes.filter((item: CheckboxKeyValue) => {
      return this.value?.input?.includes(item.value);
    });
  }

  checkExists(input: CheckboxKeyValue): boolean {
    return this.tempCheckboxes.some(item => item.key === input.key);
  }
}
