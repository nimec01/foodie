/* eslint-disable no-underscore-dangle */
import { ListNode, type SerializedListNode } from '@lexical/list';
import type { EditorConfig } from 'lexical';

export class StyledListNode extends ListNode {
  override createDOM(config: EditorConfig) {
    const dom = super.createDOM(config);

    dom.classList.add('list-inside');
    if (this.__listType === 'bullet') {
      dom.classList.add('list-disc');
    } else if (this.__listType === 'number') {
      dom.classList.add('list-decimal');
    }

    return dom;
  }

  static override getType() {
    return 'styled-list';
  }

  static override clone(node: StyledListNode) {
    return new StyledListNode(node.__listType, node.__start, node.__key);
  }

  override exportJSON(): SerializedListNode {
    return super.exportJSON();
  }

  static override importJSON(serializedNode: SerializedListNode) {
    const { listType, start } = serializedNode;
    return new StyledListNode(listType, start);
  }
}
