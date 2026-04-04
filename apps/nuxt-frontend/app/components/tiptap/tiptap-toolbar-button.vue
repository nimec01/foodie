<script lang="ts" setup>
const { active } = defineProps<{
  active?: boolean;
}>();

const emit = defineEmits<{
  (event: 'click'): void;
}>();
</script>

<template>
  <button
    type="button"
    class="btn btn-ghost btn-sm btn-square w-7 h-7"
    :class="{ 'btn-active': !!active }"
    @mousedown.prevent
    @click="emit('click')"
  >
    <slot />
  </button>
</template>
