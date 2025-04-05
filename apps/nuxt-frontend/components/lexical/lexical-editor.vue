<script setup lang="ts">
import { ListItemNode, ListNode } from '@lexical/list';
import type { EditorState } from 'lexical';

import type { InitialConfigType } from 'lexical-vue';
import {
  LexicalComposer,
  LexicalContentEditable,
  LexicalHistoryPlugin,
  LexicalListPlugin,
  LexicalOnChangePlugin,
  LexicalRichTextPlugin,
} from 'lexical-vue';

import { StyledListNode } from './lexical-styled-list';

const emit = defineEmits<{
  (event: 'change', editorState: EditorState): void;
}>();

const { namespace, editorState, name, readonly } = defineProps<{
  namespace?: string;
  editorState?: InitialConfigType['editorState'];
  minContentHeight?: string;
  name?: string;
  readonly?: boolean;
}>();

const config: InitialConfigType = {
  namespace: namespace ?? name ?? 'LexicalEditor',
  editable: !readonly,
  theme: {
    text: {
      underline: 'underline',
      strikethrough: 'line-through',
    },
  },
  editorState,
  nodes: [ListItemNode, ListNode, StyledListNode],
  // eslint-disable-next-line no-console
  onError: console.error,
};

const currentState = ref<string | undefined>(undefined);

function onStateChange(updatedEditorState: EditorState) {
  emit('change', updatedEditorState);
  currentState.value = JSON.stringify(updatedEditorState.toJSON());
}
</script>
<template>
  <ClientOnly>
    <LexicalComposer :initial-config="config">
      <input type="hidden" :name="name" :value="currentState" />
      <div class="border rounded-field border-gray-200">
        <LexicalEditorToolbar v-if="!readonly" />
        <div
          :style="{ 'min-height': minContentHeight ?? '20rem' }"
          class="relative"
        >
          <LexicalRichTextPlugin>
            <template #contentEditable>
              <LexicalContentEditable
                :style="{ 'min-height': minContentHeight ?? '20rem' }"
                class="outline-none p-2"
              />
            </template>
            <template #placeholder>
              <div
                v-if="!readonly"
                class="absolute top-2 left-2 select-none pointer-events-none text-base-content/60"
              >
                <slot name="placeholder" />
              </div>
            </template>
          </LexicalRichTextPlugin>
        </div>
        <LexicalOnChangePlugin @change="onStateChange" />
        <LexicalHistoryPlugin />
        <LexicalListPlugin />
      </div>
    </LexicalComposer>
  </ClientOnly>
</template>
