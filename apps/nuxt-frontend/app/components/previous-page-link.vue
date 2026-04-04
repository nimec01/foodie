<script lang="ts" setup>
defineProps<{
  to: string;
  classes?: string;
}>();
</script>

<template>
  <NuxtLink :to="to" class="w-fit flex items-center my-2 gap-1 font-semibold text-sm text-base-content/50" :class="[classes]">
    <Icon name="heroicons:arrow-left-20-solid" />
    <slot />
  </NuxtLink>
</template>
