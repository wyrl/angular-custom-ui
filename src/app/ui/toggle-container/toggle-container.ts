import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ToggleSwitch } from '../toggle-switch/toggle-switch';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'toggle-container',
  imports: [ToggleSwitch, CommonModule, FormsModule],
  templateUrl: './toggle-container.html',
  styleUrl: './toggle-container.css',
  standalone: true,
})
export class ToggleContainer {
  @Input() title = '';
  @Input() toggleInput: 'On' | 'Off' = 'Off';
  @Output() onToggle = new EventEmitter<'On' | 'Off'>();

  onToggleHandler(value: 'On' | 'Off') {
    this.toggleInput = value;
    this.onToggle.emit(value);
  }
}
