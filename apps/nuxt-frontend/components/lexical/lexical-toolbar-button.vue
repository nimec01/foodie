<script lang="ts" setup generic="T">
import type { LexicalCommand } from 'lexical';
import { useLexicalComposer } from 'lexical-vue';

const { command, payload } = defineProps<{
  command?: LexicalCommand<T>;
  payload?: T;
  active?: boolean;
}>();

const emit = defineEmits<{
  (event: 'click'): void;
}>();

const editor = useLexicalComposer();

function dispatchCommand() {
  if (command && payload) {
    editor.dispatchCommand(command, payload);
  }
  emit('click');
}
</script>

<template>
  <button
    class="btn btn-ghost btn-sm btn-square w-7 h-7"
    :class="{ 'btn-active': !!active }"
    @click="dispatchCommand"
  >
    <slot />
  </button>
</template>
