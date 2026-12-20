<script lang="ts">
  import TimbreSelect from '../ui/TimbreSelect.svelte';
  import VolumeSelect from '../ui/VolumeSelect.svelte';

  const {
    showSettingsModal
  } = $props();
</script>

<footer>
  <div>
    <div>
      <VolumeSelect />
    </div>
  </div>
  <div class="flex-stretch">
    <div>
      <TimbreSelect />
    </div>
  </div>
  <div>
    <button id="settings-button" onclick={showSettingsModal}>•••</button>
  </div>
</footer>

<style>
  footer {
    width: 100%;
    background-color: var(--dark-gray);
    padding: 16px 0;
    display: flex;
    align-items: center;
    overflow: auto;
  }
  footer>div {
    margin: 0 16px 0 24px;
  }

  #settings-button {
    border: none;
    background-color: var(--gray);
    color: var(--white);
    font-size: 0.8rem;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .flex-stretch {
    flex: 1;
  }
</style>
