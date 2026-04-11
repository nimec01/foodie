<script setup lang="ts">
import Footer from '~/components/footer.vue';
import NavbarMenu from '~/components/navbar/navbar-menu.vue';
</script>

<template>
  <div class="flex flex-col h-screen">
    <NavbarMenu />
    <div class="grow overflow-auto">
      <slot />
    </div>
    <div class="pt-6">
      <Footer />
    </div>
  </div>
</template>
