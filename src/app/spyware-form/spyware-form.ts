import { Component, OnInit } from '@angular/core';
import { Spyware } from '../classes';
import { ToggleText } from '../ui/toggle-text/toggle-text';
import {
  CheckboxKeyValue,
  ToggleCheckboxes,
} from '../ui/toggle-checkboxes/toggle-checkboxes';
import { FormsModule } from '@angular/forms';
import { VERDICT_VALUES } from '../constants';

@Component({
  selector: 'app-spyware-form',
  imports: [ToggleText, FormsModule, ToggleCheckboxes],
  templateUrl: './spyware-form.html',
  styleUrl: './spyware-form.css',
})
export class SpywareForm implements OnInit {
  spywareData = new Spyware();
  verdictOptions = VERDICT_VALUES;
  dataTypes: CheckboxKeyValue[] = [
    { key: 'full-name', value: 'Full Name' },
    { key: 'phone-number', value: 'Phone Number' },
    { key: 'email-address', value: 'Email Address' },
    { key: 'social-security-number', value: 'Social Security Number' },
    { key: 'credit-card-number', value: 'Credit Card Number' },
  ];

  ngOnInit() {
    this.spywareData.name.enabled = true;
    this.spywareData.name.input = 'Hello';
    this.spywareData.dataTypes.input.push("Phone Number");
  }
}
