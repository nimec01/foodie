<script lang="ts" setup>
import type { NotivueItem } from 'notivue';

const { item } = defineProps<{
  item: NotivueItem<object>;
}>();
</script>

<template>
  <div
    role="alert"
    class="alert border-none alert-vertical sm:alert-horizontal shadow-xl"
    :data-notification="item.type"
  >
    <div v-if="item.title">
      <h3 class="font-bold">
        {{ item.title }}
      </h3>
      <div
        class="text-xs"
        :role="item.ariaRole"
        :aria-live="item.ariaLive"
        aria-atomic="true"
      >
        {{ item.message }}
      </div>
    </div>
    <span
      v-else
      :role="item.ariaRole"
      :aria-live="item.ariaLive"
      aria-atomic="true"
    >{{ item.message }}</span>
    <button class="btn btn-ghost btn-square btn-sm" @click="item.destroy">
      <Icon name="heroicons:x-mark-20-solid" />
    </button>
  </div>
</template>
