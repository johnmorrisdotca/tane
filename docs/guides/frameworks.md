---
title: "In a framework"
section: how-to
order: 14
description: "A seeded order in React, Vue, Svelte and Angular."
---

The draws are plain functions, so each framework holds a seed and works the order out from it. Each of these shows the same six names and moves to the next seed with a button.

## React

```tsx no-check
import { mulberry32, shuffled } from "@johnmorrisdotca/tane";
import { useState } from "react";

const NAMES = ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"];

export function Order() {
  const [seed, setSeed] = useState(42);
  return (
    <>
      <ol>
        {shuffled(mulberry32(seed), [...NAMES]).map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ol>
      <button type="button" onClick={() => setSeed(seed + 1)}>
        Next seed
      </button>
    </>
  );
}
```

```tsx no-check
import { createRoot } from "react-dom/client";
import { Order } from "./order";

createRoot(document.getElementById("app")!).render(<Order />);
```

## Vue

```vue
<script setup lang="ts">
import { mulberry32, shuffled } from "@johnmorrisdotca/tane";
import { computed, ref } from "vue";

const NAMES = ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"];
const seed = ref(42);
const order = computed(() => shuffled(mulberry32(seed.value), [...NAMES]));
</script>

<template>
  <ol>
    <li v-for="name in order" :key="name">{{ name }}</li>
  </ol>
  <button type="button" @click="seed += 1">Next seed</button>
</template>
```

```ts no-check
import { createApp } from "vue";
import Order from "./Order.vue";

createApp(Order).mount("#app");
```

```js no-check
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue()] };
```

## Svelte

```svelte
<script lang="ts">
  import { mulberry32, shuffled } from "@johnmorrisdotca/tane";

  const NAMES = ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"];
  let seed = $state(42);
  const order = $derived(shuffled(mulberry32(seed), [...NAMES]));
</script>

<ol>
  {#each order as name (name)}
    <li>{name}</li>
  {/each}
</ol>
<button type="button" onclick={() => (seed += 1)}>Next seed</button>
```

```ts no-check
import { mount } from "svelte";
import Order from "./Order.svelte";

mount(Order, { target: document.getElementById("app")! });
```

## Angular

```ts no-check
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
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { OrderComponent } from "./order.component";

void bootstrapApplication(OrderComponent, { providers: [provideZonelessChangeDetection()] });
```
