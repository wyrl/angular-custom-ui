import { Component, OnInit } from '@angular/core';
import { Spyware } from '../classes';
import { ToggleText } from '../toggle-text/toggle-text';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-spyware-form',
  imports: [ToggleText, FormsModule],
  templateUrl: './spyware-form.html',
  styleUrl: './spyware-form.css'
})
export class SpywareForm implements OnInit {
  spywareData = new Spyware();

  ngOnInit() {
    this.spywareData.name.enabled = true;
    this.spywareData.name.input = 'Hello';
  }

  

}
