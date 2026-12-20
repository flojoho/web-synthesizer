<script lang=ts>
  import timbre, { setTimbre } from '../timbre.svelte.js';
  import type { Timbre } from '../timbre.svelte.js';
</script>

<select
  bind:value={timbre.value}
  onchange={e => setTimbre(e.currentTarget.value as Timbre)}
>
  <option value="square">square</option>
  <option value="sawtooth">sawtooth</option>
  <option value="triangle">triangle</option>
  <option value="sine">sine</option>
</select>

<style>

</style>
