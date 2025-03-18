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
</template>
