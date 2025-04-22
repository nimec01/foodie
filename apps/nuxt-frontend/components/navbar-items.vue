<script lang="ts" setup>
defineProps<{
  linkClass?: string;
}>();

const emit = defineEmits<{
  (event: 'click'): void;
}>();
</script>

<template>
  <li>
    <NuxtLink to="/" :class="linkClass" @click="() => emit('click')">
      Startseite
    </NuxtLink>
  </li>
  <li>
    <NuxtLink to="/dishes" :class="linkClass" @click="() => emit('click')">
      Gerichte
    </NuxtLink>
  </li>
  <li>
    <NuxtLink to="/calendar" :class="linkClass" @click="() => emit('click')">
      Kalender
    </NuxtLink>
  </li>
</template>
