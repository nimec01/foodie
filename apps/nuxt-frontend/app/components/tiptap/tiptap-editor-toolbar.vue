<script lang="ts" setup>
import type { Editor } from '@tiptap/vue-3';

const { editor } = defineProps<{
  editor: Editor;
}>();
</script>

<template>
  <div
    class="bg-base-200/20 rounded-t-lg border-b border-gray-200 p-2 flex gap-1"
  >
    <TiptapToolbarButton
      :active="editor.isActive('heading', { level: 1 }) === false && editor.isActive('heading', { level: 2 }) === false && editor.isActive('heading', { level: 3 }) === false"
      @click="editor.chain().focus().setParagraph().run()"
    >
      <span class="font-normal">N</span>
    </TiptapToolbarButton>
    <TiptapToolbarButton
      :active="editor.isActive('heading', { level: 1 })"
      @click="editor.chain().focus().toggleHeading({ level: 1 }).run()"
    >
      <Icon name="heroicons:h1-20-solid" />
    </TiptapToolbarButton>
    <TiptapToolbarButton
      :active="editor.isActive('heading', { level: 2 })"
      @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
    >
      <Icon name="heroicons:h2-20-solid" />
    </TiptapToolbarButton>
    <TiptapToolbarButton
      :active="editor.isActive('heading', { level: 3 })"
      @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
    >
      <Icon name="heroicons:h3-20-solid" />
    </TiptapToolbarButton>

    <div class="w-4" />

    <TiptapToolbarButton
      :active="editor.isActive('bold')"
      @click="editor.chain().focus().toggleBold().run()"
    >
      <Icon name="heroicons:bold-20-solid" />
    </TiptapToolbarButton>
    <TiptapToolbarButton
      :active="editor.isActive('italic')"
      @click="editor.chain().focus().toggleItalic().run()"
    >
      <Icon name="heroicons:italic-20-solid" />
    </TiptapToolbarButton>
    <TiptapToolbarButton
      :active="editor.isActive('underline')"
      @click="editor.chain().focus().toggleUnderline().run()"
    >
      <Icon name="heroicons:underline-20-solid" />
    </TiptapToolbarButton>
    <TiptapToolbarButton
      :active="editor.isActive('strike')"
      @click="editor.chain().focus().toggleStrike().run()"
    >
      <Icon name="heroicons:strikethrough-20-solid" />
    </TiptapToolbarButton>

    <div class="w-4" />

    <TiptapToolbarButton
      :active="editor.isActive('bulletList')"
      @click="editor.chain().focus().toggleBulletList().run()"
    >
      <Icon name="heroicons:list-bullet-20-solid" />
    </TiptapToolbarButton>

    <TiptapToolbarButton
      :active="editor.isActive('orderedList')"
      @click="editor.chain().focus().toggleOrderedList().run()"
    >
      <Icon name="heroicons:numbered-list-20-solid" />
    </TiptapToolbarButton>
  </div>
</template>
