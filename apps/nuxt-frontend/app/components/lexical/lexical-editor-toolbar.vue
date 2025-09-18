<script lang="ts" setup>
import { $createListItemNode } from '@lexical/list';
import { $getSelectionStyleValueForProperty } from '@lexical/selection';
import {
  $createTextNode,
  $getSelection,
  $isRangeSelection,
  $isTextNode,
  FORMAT_TEXT_COMMAND,
} from 'lexical';
import { useLexicalComposer } from 'lexical-vue';
import { StyledListNode } from './lexical-styled-list';

const editor = useLexicalComposer();

const fontSize = ref('16px');
const isBold = ref(false);
const isItalic = ref(false);
const isUnderline = ref(false);
const isStrikethrough = ref(false);

function $updateToolbar() {
  const selection = $getSelection();
  if ($isRangeSelection(selection)) {
    isBold.value = selection.hasFormat('bold');
    isItalic.value = selection.hasFormat('italic');
    isUnderline.value = selection.hasFormat('underline');
    isStrikethrough.value = selection.hasFormat('strikethrough');
    fontSize.value = $getSelectionStyleValueForProperty(
      selection,
      'font-size',
      '16px',
    );
  }
}

onMounted(() => {
  const unregisterUpdateListener = editor.registerUpdateListener(
    ({ editorState }) => {
      editorState.read(() => {
        $updateToolbar();
      });
    },
  );

  onUnmounted(() => {
    unregisterUpdateListener();
  });
});

function addList(type: 'bullet' | 'number' = 'bullet') {
  editor.update(() => {
    const selection = $getSelection();
    if (selection && $isRangeSelection(selection)) {
      const listItemNode = $createListItemNode();

      // Get the selected text content, if any
      const selectedText = selection.getTextContent();

      // If there's selected text, use it as the list item content
      // Otherwise, create an empty list item (just the bullet/number)
      if (selectedText.trim()) {
        listItemNode.append($createTextNode(selectedText));
      }

      const listNode = new StyledListNode(type);
      listNode.append(listItemNode);

      // Replace the selection with the list
      selection.insertNodes([listNode]);
    }
  });
}

function setFontSize(type: 'normal' | 'h1' | 'h2' | 'h3') {
  editor.update(() => {
    const selection = $getSelection();

    if (!$isRangeSelection(selection)) {
      return;
    }

    const nodes = selection.getNodes();

    for (const node of nodes) {
      if ($isTextNode(node)) {
        const currentStyle = node.getStyle();

        switch (type) {
          case 'h1': {
            node.setStyle(`${currentStyle}; font-size: 30px`);

            break;
          }
          case 'h2': {
            node.setStyle(`${currentStyle}; font-size: 24px`);

            break;
          }
          case 'h3': {
            node.setStyle(`${currentStyle}; font-size: 20px`);

            break;
          }
          default: {
            node.setStyle(`${currentStyle}; font-size: 16px`);

            break;
          }
        }
      }
    }
  });
}
</script>

<template>
  <div
    class="bg-base-200/20 rounded-t-lg border-b border-gray-200 p-2 flex gap-1"
  >
    <LexicalToolbarButton
      :active="fontSize === '16px'"
      @click="() => setFontSize('normal')"
    >
      <span class="font-normal">N</span>
    </LexicalToolbarButton>
    <LexicalToolbarButton
      :active="fontSize === '30px'"
      @click="() => setFontSize('h1')"
    >
      <Icon name="heroicons:h1-20-solid" />
    </LexicalToolbarButton>
    <LexicalToolbarButton
      :active="fontSize === '24px'"
      @click="() => setFontSize('h2')"
    >
      <Icon name="heroicons:h2-20-solid" />
    </LexicalToolbarButton>
    <LexicalToolbarButton
      :active="fontSize === '20px'"
      @click="() => setFontSize('h3')"
    >
      <Icon name="heroicons:h3-20-solid" />
    </LexicalToolbarButton>

    <div class="w-4" />

    <LexicalToolbarButton
      :command="FORMAT_TEXT_COMMAND"
      payload="bold"
      :active="isBold"
    >
      <Icon name="heroicons:bold-20-solid" />
    </LexicalToolbarButton>
    <LexicalToolbarButton
      :command="FORMAT_TEXT_COMMAND"
      payload="italic"
      :active="isItalic"
    >
      <Icon name="heroicons:italic-20-solid" />
    </LexicalToolbarButton>
    <LexicalToolbarButton
      :command="FORMAT_TEXT_COMMAND"
      payload="underline"
      :active="isUnderline"
    >
      <Icon name="heroicons:underline-20-solid" />
    </LexicalToolbarButton>
    <LexicalToolbarButton
      :command="FORMAT_TEXT_COMMAND"
      payload="strikethrough"
      :active="isStrikethrough"
    >
      <Icon name="heroicons:strikethrough-20-solid" />
    </LexicalToolbarButton>

    <div class="w-4" />

    <LexicalToolbarButton @click="() => addList('bullet')">
      <Icon name="heroicons:list-bullet-20-solid" />
    </LexicalToolbarButton>

    <LexicalToolbarButton @click="() => addList('number')">
      <Icon name="heroicons:numbered-list-20-solid" />
    </LexicalToolbarButton>
  </div>
</template>
