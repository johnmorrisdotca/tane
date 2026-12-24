import { Component, computed, signal } from "@angular/core";
import { mulberry32, shuffled } from "@johnmorrisdotca/tane";

const NAMES = ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"];

@Component({
  selector: "app-order",
  template: `<ol>
      @for (name of order(); track name) {
        <li>{{ name }}</li>
      }
    </ol>
    <button type="button" (click)="next()">Next seed</button>`,
})
export class OrderComponent {
  seed = signal(42);
  order = computed(() => shuffled(mulberry32(this.seed()), [...NAMES]));
  next() {
    this.seed.update((value) => value + 1);
  }
}
