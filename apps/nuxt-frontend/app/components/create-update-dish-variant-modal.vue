<script setup lang="ts">
import type { DishVariant } from '@nimec/hono-api';
import { VueFinalModal } from 'vue-final-modal';

const { variant } = defineProps<{
  type: 'create' | 'update';
  variant?: DishVariant;
}>();

const emit = defineEmits<{
  (event: 'submitted', data: FormData): void;
}>();

interface FormData {
  name: string;
  description: string | undefined;
  isAvailableForRecommendations: boolean;
}

const initialFormData = ref<FormData>({
  name: '',
  description: undefined,
  isAvailableForRecommendations: true,
});

const formData = ref<FormData>({ ...initialFormData.value });

function handleFormSubmission() {
  emit('submitted', formData.value);
}

function handleFormReset() {
  formData.value = { ...initialFormData.value };
}

watch(() => variant, (newVariant) => {
  if (newVariant) {
    initialFormData.value = {
      name: newVariant.name,
      description: newVariant.description as string | undefined,
      isAvailableForRecommendations: newVariant.isAvailableForRecommendations ?? true,
    };
    formData.value = {
      name: newVariant.name,
      description: newVariant.description as string | undefined,
      isAvailableForRecommendations: newVariant.isAvailableForRecommendations ?? true,
    };
  }
}, { immediate: true });
</script>

<template>
  <VueFinalModal
    class="flex justify-center items-center"
    content-class="flex flex-col max-w-xl"
    :click-to-close="false"
  >
    <!-- @vue-expect-error The close functions is not properly typed -->
    <template #default="{ close }">
      <div class="card min-w-96 bg-base-200 card-md shadow-sm">
        <div class="card-body relative">
          <button
            class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            @click="() => close()"
          >
            <Icon name="heroicons:x-mark-20-solid" />
          </button>
          <form @submit.prevent="handleFormSubmission">
            <h3 class="text-lg font-bold">
              <!-- eslint-disable-next-line @cspell/spellchecker -->
              Gerichtsvariante {{ type === 'create' ? 'erstellen' : 'bearbeiten' }}
            </h3>
            <fieldset class="fieldset">
              <legend class="fieldset-legend">
                Name
              </legend>
              <input
                v-model="formData.name"
                type="text"
                name="name"
                class="input w-full validator"
                required
              >
              <div class="fieldset-label">
                Wie heißt diese Variante?
              </div>
              <div class="validator-hint">
                Eine Gerichtsvariante benötigt einen Namen.
              </div>
            </fieldset>
            <fieldset class="fieldset">
              <legend class="fieldset-legend">
                Beschreibung
              </legend>
              <textarea
                v-model="formData.description"
                name="description"
                class="textarea w-full h-24"
              />
              <div class="fieldset-label">
                (Optional) Was sollte man über diese Gerichtsvariante wissen?
              </div>
            </fieldset>
            <fieldset class="fieldset">
              <legend class="fieldset-legend">
                Zur Servierung verfügbar
              </legend>
              <label class="label cursor-pointer">
                <input
                  v-model="formData.isAvailableForRecommendations"
                  type="checkbox"
                  class="toggle toggle-primary"
                >
              </label>
              <div class="fieldset-label">
                Nicht verfügbare Varianten werden nicht zur Servierung vorgeschlagen.
              </div>
            </fieldset>
            <div class="mt-2 flex gap-2">
              <button type="submit" class="btn btn-primary">
                <!-- eslint-disable-next-line @cspell/spellchecker -->
                {{ type === 'create' ? 'Erstellen' : 'Speichern' }}
              </button>
              <button type="button" class="btn btn-soft btn-secondary" @click="handleFormReset">
                Felder zurücksetzen
              </button>
            </div>
          </form>
        </div>
      </div>
    </template>
  </VueFinalModal>
</template>
