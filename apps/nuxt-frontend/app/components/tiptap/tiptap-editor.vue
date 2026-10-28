<script setup lang="ts">
import Bold from '@tiptap/extension-bold';
import Document from '@tiptap/extension-document';
import HardBreak from '@tiptap/extension-hard-break';
import Heading from '@tiptap/extension-heading';
import Italic from '@tiptap/extension-italic';
import { BulletList, ListItem, ListKeymap, OrderedList } from '@tiptap/extension-list';
import Paragraph from '@tiptap/extension-paragraph';
import { Placeholder } from '@tiptap/extension-placeholder';
import Strike from '@tiptap/extension-strike';
import Text from '@tiptap/extension-text';
import Underline from '@tiptap/extension-underline';
import { TrailingNode, UndoRedo } from '@tiptap/extensions';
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
    BulletList,
    Document,
    HardBreak,
    Heading,
    OrderedList,
    Paragraph,
    Text,
    Bold,
    Italic,
    Strike,
    Underline,
    UndoRedo,
    ListItem,
    ListKeymap,
    TrailingNode,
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

const currentJSON = computed(() => editor.value
  ? JSON.stringify(editor.value.getJSON())
  : '');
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

:deep(.tiptap h1) {
  font-size: 1.75em;
  font-weight: bold;
}

:deep(.tiptap h2) {
  font-size: 1.5em;
  font-weight: bold;
}

:deep(.tiptap h3) {
  font-size: 1.25em;
  font-weight: bold;
}
</style>
