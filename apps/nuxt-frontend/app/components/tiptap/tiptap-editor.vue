<script setup lang="ts">
import { Placeholder } from '@tiptap/extension-placeholder';
import { StarterKit } from '@tiptap/starter-kit';
import { EditorContent, useEditor } from '@tiptap/vue-3';

const { editorContent, name, readonly, placeholder } = defineProps<{
  editorContent?: string;
  name?: string;
  readonly?: boolean;
  placeholder?: string;
}>();

const emit = defineEmits<{
  (event: 'change', json: string): void;
}>();

function parseContent(content?: string) {
  if (!content)
    return undefined;
  try {
    return JSON.parse(content);
  } catch {
    return content;
  }
}

const editor = useEditor({
  editable: !readonly,
  content: parseContent(editorContent),
  extensions: [
    StarterKit,
    Placeholder.configure({
      placeholder: placeholder ?? '',
    }),
  ],
  onUpdate: ({ editor: e }) => {
    emit('change', JSON.stringify(e.getJSON()));
  },
});

watch(
  () => editorContent,
  (newContent) => {
    if (editor.value) {
      editor.value.commands.setContent(parseContent(newContent) ?? '', { emitUpdate: false });
    }
  },
);

onBeforeUnmount(() => {
  editor.value?.destroy();
});

const currentJSON = computed(() => editor.value ? JSON.stringify(editor.value.getJSON()) : '');
</script>

<template>
  <ClientOnly>
    <div
      class="border rounded-field border-gray-200 h-full w-full flex flex-col bg-base-100 text-base-content"
    >
      <TiptapEditorToolbar v-if="!readonly && editor" :editor="editor" />
      <input type="hidden" :name="name" :value="currentJSON">
      <div
        class="grow"
        :class="{ 'cursor-text': !readonly }"
        :tabindex="!readonly ? -1 : undefined"
        @click="editor?.commands.focus()"
      >
        <EditorContent
          :editor="editor"
          class="outline-none p-2 h-full w-full max-w-none text-base [&_.tiptap]:outline-none [&_.tiptap]:h-full [&_.tiptap]:min-h-24"
        />
      </div>
    </div>
  </ClientOnly>
</template>

<style scoped>
:deep(.tiptap p.is-editor-empty:first-child::before) {
  content: attr(data-placeholder);
  float: left;
  color: oklch(var(--bc) / 0.4);
  pointer-events: none;
  height: 0;
}

:deep(.tiptap ol) {
  list-style: decimal;
  padding-left: 1rem;
}

:deep(.tiptap ul) {
  list-style: disc;
  padding-left: 1rem;
}
</style>
