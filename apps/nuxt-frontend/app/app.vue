<script lang="ts" setup>
import { ModalsContainer } from 'vue-final-modal';
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>

  <Notivue v-slot="notivueItem">
    <ToastNotification :item="notivueItem" />
  </Notivue>

  <ModalsContainer />
</template>
