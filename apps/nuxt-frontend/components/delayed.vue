<script lang="ts" setup>
const show = ref(false);

const properties = defineProps<{
  delay: number;
}>();

onMounted(() => {
  setTimeout(() => {
    show.value = true;
  }, properties.delay);
});
</script>

<template>
  <slot v-if="show" />
</template>
