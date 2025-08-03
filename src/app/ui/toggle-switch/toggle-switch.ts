import { Component, EventEmitter, forwardRef, Input, Output } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'toggle-switch',
  templateUrl: './toggle-switch.html',
  styleUrl: './toggle-switch.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleSwitch),
      multi: true
    }
  ]
})
export class ToggleSwitch implements ControlValueAccessor {
  @Input() title = '';
  @Output() onToggle = new EventEmitter<'On' | 'Off'>();
  value: 'On' | 'Off' = 'Off';
  disabled = false;

  onChange = (value: 'On' | 'Off') => {
    this.onToggle.emit(value);
  };
  onTouched = () => {};

  writeValue(value: 'On' | 'Off'): void {
    this.value = value === 'On' ? 'On' : 'Off';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  toggle() {
    if (this.disabled) return;
    this.value = this.value === 'On' ? 'Off' : 'On';
    this.onChange(this.value);
    this.onToggle.emit(this.value);
    this.onTouched();
  }
}
