<script lang="ts" setup>
import { useStorage } from '@vueuse/core';

const state = useStorage('darkModeEnabled', false);

function stateChanged(event: Event) {
  const checked = (event.target as HTMLInputElement).checked;
  state.value = checked;
}
</script>

<template>
  <ClientOnly>
    <label class="swap swap-rotate px-2">
      <input type="checkbox" class="theme-controller" value="foodie-dark" :checked="state" @change="stateChanged">

      <Icon name="heroicons:sun-20-solid" size="1.5rem" class="swap-off" />
      <Icon name="heroicons:moon-20-solid" size="1.5rem" class="swap-on" />
    </label>
  </ClientOnly>
</template>
