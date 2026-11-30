import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  standalone: true,
  selector: 'app-order-card',
  styleUrl: './order-card.scss',
  templateUrl: './order-card.html',
})
export class OrderCard {
  id = input.required<number>();
  title = input.required<string>();
  status = input.required<string>();

  selected = output<number>();

  selectOrder() {
    this.selected.emit(this.id());
  }
}
