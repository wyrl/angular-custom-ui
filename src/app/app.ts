import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToggleSwitch } from './ui/toggle-switch/toggle-switch';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SpywareForm as AppSpywareForm } from './spyware-form/spyware-form';


interface SpywareForm{
  name: string,
  verdict: 'True Positive' | 'False Positive' | undefined,
  screenshots: string[],
  summary: string
}




@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppSpywareForm, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  toggleName="On";
  spywareForm: SpywareForm = {
    name: '',
    verdict: undefined,
    screenshots: [],
    summary: ''
  };
  protected readonly title = signal('custome-ui');
}
