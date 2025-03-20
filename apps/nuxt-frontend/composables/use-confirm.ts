import { useModal } from 'vue-final-modal';
import ModalConfirm from '~/components/confirm-modal.vue';

type ConfirmModalOptions = {
  title: string;
  message: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
};

export const useConfirm = () => {
  const modalOptions = ref<ConfirmModalOptions>();
  const resolveFunction = ref<(value: unknown) => void>();

  const { open, close, patchOptions } = useModal({
    component: ModalConfirm,
    attrs: {
      title: '',
      onConfirm: () => {
        if (resolveFunction.value) {
          resolveFunction.value(true);
          resolveFunction.value = undefined;
        }
        close();
      },
      onClosed: () => {
        if (resolveFunction.value) {
          resolveFunction.value(false);
          resolveFunction.value = undefined;
        }
      },
    },
    slots: {
      default: `<p></p>`,
    },
  });

  watch(modalOptions, (updatedModalOptions) => {
    patchOptions({
      attrs: {
        title: updatedModalOptions?.title,
        confirmButtonText: updatedModalOptions?.confirmButtonText,
        cancelButtonText: updatedModalOptions?.cancelButtonText,
      },
      slots: {
        default: `<p>${updatedModalOptions?.message}</p>`,
      },
    });
  });

  const openModal = (options: ConfirmModalOptions) =>
    new Promise((resolve) => {
      modalOptions.value = options;
      resolveFunction.value = resolve;
      open();
    });

  return openModal;
};
