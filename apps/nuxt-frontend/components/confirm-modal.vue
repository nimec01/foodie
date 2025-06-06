<script setup lang="ts">
import { VueFinalModal } from 'vue-final-modal';

defineProps<{
  title?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
}>();

const emit = defineEmits<{
  (event: 'confirm' | 'closed'): void;
}>();
</script>

<template>
  <VueFinalModal
    class="flex justify-center items-center"
    content-class="flex flex-col max-w-xl"
    @closed="() => emit('closed')"
  >
    <!-- @vue-expect-error The close functions is not properly typed -->
    <template #default="{ close }">
      <div class="card min-w-96 bg-base-200 card-md shadow-sm">
        <div class="card-body">
          <h2 class="card-title">
            {{ title }}
          </h2>
          <slot />
          <div class="justify-end card-actions">
            <button
              class="btn btn-success shadow-none"
              @click="emit('confirm')"
            >
              <!-- eslint-disable-next-line @cspell/spellchecker -->
              {{ confirmButtonText ?? 'Bestätigen' }}
            </button>
            <button class="btn btn-error shadow-none" @click="() => close()">
              <!-- eslint-disable-next-line @cspell/spellchecker -->
              {{ cancelButtonText ?? 'Abbrechen' }}
            </button>
          </div>
        </div>
      </div>
    </template>
  </VueFinalModal>
</template>
