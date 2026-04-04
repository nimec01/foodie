<script setup lang="ts">
import { Underline } from '@tiptap/extension-underline';
import { StarterKit } from '@tiptap/starter-kit';
import { EditorContent, useEditor } from '@tiptap/vue-3';

const { editorContent, name, readonly } = defineProps<{
  editorContent?: string;
  name?: string;
  readonly?: boolean;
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
    Underline,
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
      <div class="relative grow">
        <EditorContent
          :editor="editor"
          class="outline-none p-2 h-full w-full prose prose-sm max-w-none [&_.tiptap]:outline-none [&_.tiptap]:h-full [&_.tiptap]:min-h-24"
        />
        <div
          v-if="!readonly && editor && editor.isEmpty"
          class="absolute top-2 left-2 select-none pointer-events-none text-base-content/60"
        >
          <slot name="placeholder" />
        </div>
      </div>
    </div>
  </ClientOnly>
</template>
