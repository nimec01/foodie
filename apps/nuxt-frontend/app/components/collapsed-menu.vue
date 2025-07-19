<script lang="ts" setup>
defineProps<{
  id: string;
}>();
</script>

<template>
  <div>
    <button class="btn btn-sm btn-neutral" :popovertarget="`cm-${id}`" :style="`anchor-name:--cm-${id}`">
      <slot name="button-content">
        <Icon name="heroicons:ellipsis-horizontal-20-solid" />
      </slot>
    </button>
    <ul
      :id="`cm-${id}`"
      :style="`position-anchor:--cm-${id}; position-area: bottom span-left`"
      class="dropdown menu flex gap-1 rounded-box bg-base-100 border border-neutral/20 shadow-sm"
      popover
    >
      <slot name="menu-content" :popover-id="`cm-${id}`" />
    </ul>
  </div>
</template>
