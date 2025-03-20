<script lang="ts" setup>
import { ModalsContainer } from 'vue-final-modal';
</script>

<template>
  <div class="w-screen h-screen flex flex-col">
    <navbar-menu />
    <div class="p-6 grow container mx-auto overflow-auto">
      <NuxtPage />
    </div>
  </div>

  <Notivue v-slot="notivueItem">
    <ToastNotification :item="notivueItem" />
  </Notivue>

  <ModalsContainer />
</template>
