<script lang="ts" setup>
const properties = defineProps<{
  delay: number;
}>();

const show = ref(false);

onMounted(() => {
  setTimeout(() => {
    show.value = true;
  }, properties.delay);
});
</script>

<template>
  <slot v-if="show" />
</template>
