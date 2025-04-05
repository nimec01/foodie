<script lang="ts" setup>
import type { EditorState } from 'lexical';
import { useLexicalComposer } from 'lexical-vue';

const { editorState } = defineProps<{
  editorState?: string | EditorState;
}>();

const editor = useLexicalComposer();

watch(
  () => editorState,
  (updatedEditorState) => {
    if (updatedEditorState) {
      editor.update(() => {
        if (typeof updatedEditorState === 'string') {
          const parsedState = editor.parseEditorState(updatedEditorState);
          editor.setEditorState(parsedState);
        } else {
          editor.setEditorState(updatedEditorState);
        }
      });
    }
  }
);
</script>

<template>
  <span v-if="false"></span>
</template>
