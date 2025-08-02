import { Component, EventEmitter, forwardRef, Input, OnInit, Output } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ToggleSwitch } from '../toggle-switch/toggle-switch';
import { InputEnabled } from '../interfaces';

@Component({
  selector: 'toggle-text',
  imports: [FormsModule, ToggleSwitch],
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
export class ToggleText implements OnInit {
  @Input() title = '';
  @Input() initToggle: 'On' | 'Off' = 'On';
  @Output() toggle = new EventEmitter<'On' | 'Off'>();
  onChange = (value: InputEnabled) => {  };
  onTouched = () => {};

  value: InputEnabled = { input: '', enabled: true };
  disabled = false;

  toggleInput: 'On' | 'Off' = 'On';

  ngOnInit() {
    this.toggleInput = this.initToggle;
  }

  onToggle(value: 'On' | 'Off') {
    this.toggleInput = value;
    this.value.enabled = value === 'On';
    this.toggle.emit(value);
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

  writeValue(value: InputEnabled): void {
    this.value = value ?? { input: '', enabled: true };
  }

  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.value.input = input.value;
    this.onChange(this.value);
    this.onTouched();
  }

}
