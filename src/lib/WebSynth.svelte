<script lang="ts">
  import './index.js';
  import ButtonGrid from './ui/ButtonGrid.svelte';
  import SettingsModal from './ui/SettingsModal.svelte';
  import settings from './settings.js';
  import Footer from './ui/Footer.svelte';
  import TopBar from './ui/TopBar.svelte';

  let buttonGridDiameter = $state(settings.get('buttonSize'));
  let buttonGridSpacing = $state(settings.get('spacingSize'));

  let isSettingsModalHidden = $state(true);

  const showSettingsModal = () => {
    isSettingsModalHidden = false;
  }
</script>

<TopBar />
<ButtonGrid diameter={buttonGridDiameter} spacing={buttonGridSpacing} />
<Footer showSettingsModal={showSettingsModal} />
<SettingsModal bind:buttonGridDiameter bind:buttonGridSpacing bind:hidden={isSettingsModalHidden} />

<style>
  
</style>
