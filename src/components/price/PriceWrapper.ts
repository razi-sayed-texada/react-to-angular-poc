import {
  Component,
  ElementRef,
  viewChild,
  input,
  output,
  effect,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  inject,
  DestroyRef,
  AfterViewInit
} from '@angular/core';
import { createRoot, Root } from 'react-dom/client';
import { Price } from './Price';
import * as React from 'react';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

const containerElementName = 'reactPriceContainer';

@Component({
  selector: 'react-price-component',
  template: `<div #${containerElementName}></div>`,
  styleUrl: './Price.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReactPriceWrapperComponent implements AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private reactRoot: Root | null = null;
  
  protected readonly containerRef = viewChild.required<ElementRef>(containerElementName);
  
  // Provide default values to ensure component renders
  readonly type = input<'header' | 'item' | 'subtotal' | 'grandtotal'>('item');
  readonly color = input<'green' | 'red' | 'primary'>();
  readonly label = input<string>('Sample Price'); // Default label
  readonly value = input<number | string>(99.99); // Default value
  
  readonly priceClick = output<void>();

  constructor() {
    effect(() => {
      if (isPlatformBrowser(this.platformId) && this.containerRef()) {
        this.render();
      }
    });

    this.destroyRef.onDestroy(() => {
      this.cleanup();
    });
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeReactRoot();
      this.render();
    }
  }

  private initializeReactRoot(): void {
    if (!this.reactRoot && this.containerRef()) {
      this.reactRoot = createRoot(this.containerRef().nativeElement);
    }
  }

  private cleanup(): void {
    if (this.reactRoot) {
      this.reactRoot.unmount();
      this.reactRoot = null;
    }
  }

  private handlePriceClick = (): void => {
    this.priceClick.emit();
  };

  private render(): void {
    if (!this.reactRoot || !isPlatformBrowser(this.platformId)) return;

    // Add error handling and ensure all required props are passed
    try {
      this.reactRoot.render(
        React.createElement(Price, {
          type: this.type(),
          color: this.color(),
          label: this.label(),
          value: this.value(),
        })
      );
    } catch (error) {
      console.error('Error rendering React Price component:', error);
    }
  }
}
