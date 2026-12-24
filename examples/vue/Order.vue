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
