import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactPriceWrapperComponent } from 'src/components/price/PriceWrapper';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactPriceWrapperComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-template');
}
