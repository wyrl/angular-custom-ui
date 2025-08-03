import { Directive, EventEmitter, Input, Output } from "@angular/core";
import { InputEnabled } from "../interfaces";

@Directive()
export abstract class BaseToggle<T = 'On' | 'Off'> {
  @Input() title = '';
  @Output() toggle = new EventEmitter<T>();
  abstract value?: InputEnabled;
  protected toggleInput: T = 'On' as T;
  protected disabled = false;

  onChange = (value: any) => {};
  onTouched = () => {};

  onToggle(value: 'On' | 'Off') {
    this.toggleInput = value as T;
    if(this.value){
      this.value.enabled = value === 'On';
    }
    this.toggle.emit(value as T);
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

  writeValue(value: any): void {
    this.value = value;
  }
}