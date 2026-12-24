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
