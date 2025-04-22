<script setup lang="ts">
import { VueFinalModal } from 'vue-final-modal';

const emit = defineEmits<{
  (event: 'submitted', data: { name: string; description?: string }): void;
}>();

function handleFormSubmission(event: Event) {
  const formElement = event.target as HTMLFormElement;
  const formData = new FormData(formElement);

  const name = formData.get('name')!.toString();
  const description = formData.get('description')?.toString();
  emit('submitted', { name, description });
}
</script>

<template>
  <VueFinalModal
    class="flex justify-center items-center"
    content-class="flex flex-col max-w-xl"
    :click-to-close="false"
  >
    <!-- @vue-expect-error The close functions is not properly typed -->
    <template #default="{ close }">
      <div class="card min-w-96 bg-base-100 card-md shadow-sm">
        <div class="card-body relative">
          <button
            class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            @click="() => close()"
          >
            <Icon name="heroicons:x-mark-20-solid" />
          </button>
          <form @submit.prevent="handleFormSubmission">
            <h3 class="text-lg font-bold">
              Gerichtsvariante erstellen
            </h3>
            <fieldset class="fieldset">
              <legend class="fieldset-legend">
                Name
              </legend>
              <input
                type="text"
                name="name"
                class="input w-full validator"
                required
              >
              <div class="validator-hint">
                Eine Gerichtsvariante benötigt einen Namen.
              </div>
            </fieldset>
            <fieldset class="fieldset">
              <legend class="fieldset-legend">
                Beschreibung
              </legend>
              <textarea
                name="description"
                class="textarea w-full h-24"
              />
              <div class="fieldset-label">
                Optional
              </div>
            </fieldset>
            <div class="mt-2 flex gap-2">
              <button type="submit" class="btn btn-primary">
                Erstellen
              </button>
              <button type="reset" class="btn btn-soft btn-secondary">
                Felder leeren
              </button>
            </div>
          </form>
        </div>
      </div>
    </template>
  </VueFinalModal>
</template>
