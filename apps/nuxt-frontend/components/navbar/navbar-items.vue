<script lang="ts" setup>
defineProps<{
  linkClass?: string;
  activeClass?: string;
  inactiveClass?: string;
}>();

const emit = defineEmits<{
  (event: 'click'): void;
}>();

const route = useRoute();

function isActive(path: string, exact: boolean = false): boolean {
  return exact
    ? route.path === path
    : route.path.startsWith(path);
}
</script>

<template>
  <li>
    <NuxtLink to="/" :class="[isActive('/', true) ? activeClass : inactiveClass, linkClass]" @click="() => emit('click')">
      Startseite
    </NuxtLink>
  </li>
  <li>
    <NuxtLink to="/dishes" :class="[isActive('/dishes', false) ? activeClass : inactiveClass, linkClass]" @click="() => emit('click')">
      Gerichte
    </NuxtLink>
  </li>
  <li>
    <NuxtLink to="/calendar" :class="[isActive('/calendar', false) ? activeClass : inactiveClass, linkClass]" @click="() => emit('click')">
      Kalender
    </NuxtLink>
  </li>
</template>
