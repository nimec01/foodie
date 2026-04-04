<script setup lang="ts">
import type { Dish } from '@nimec/hono-api';
import { useVfm, VueFinalModal } from 'vue-final-modal';

const { dishes, defaultDate } = defineProps<{
  dishes: Dish[];
  defaultDate?: string;
}>();

const emit = defineEmits<{
  (event: 'submitted', data: { date: string; dishVariantId: string }): void;
}>();

const { close: closeModal } = useVfm();

const variants = computed(() =>
  dishes
    .toSorted((a, b) =>
      (a.lastServedAt ?? '').localeCompare(b.lastServedAt ?? ''),
    )
    .flatMap(dish =>
      (dish.variants ?? [])
        .filter(variant => variant.isAvailableForRecommendations !== false) // Only include recommended variants
        .map(variant => ({
          variantId: variant.id,
          variantName: variant.name,
          dishName: dish.name,
          dishLastServedAt: dish.lastServedAt,
        })),
    ),
);

const closeSwitch = ref(true);

const selectedDate = ref(defaultDate ?? '');

watch(() => defaultDate, (val) => {
  selectedDate.value = val ?? '';
});

function handleFormSubmission(event: Event) {
  const formElement = event.target as HTMLFormElement;
  const formData = new FormData(formElement);

  const date = formData.get('date') as string;
  const dishVariantId = formData.get('dishVariantId') as string;

  emit('submitted', { date, dishVariantId });
  if (closeSwitch.value) {
    closeModal('add-serve-event-modal');
  }
}
</script>

<template>
  <VueFinalModal
    class="flex justify-center items-center"
    content-class="flex flex-col max-w-xl"
    modal-id="add-serve-event-modal"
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
              Gerichtshistorie hinzufügen
            </h3>

            <fieldset class="fieldset">
              <legend class="fieldset-legend">
                Datum
              </legend>
              <input
                v-model="selectedDate"
                type="date"
                name="date"
                class="input w-full"
                required
              >
              <div class="fieldset-label">
                Wann wird oder wurde dieses Gericht serviert?
              </div>
            </fieldset>
            <fieldset class="fieldset">
              <legend class="fieldset-legend">
                Gerichtsvariante
              </legend>
              <Combobox
                :options="
                  variants.map((variant) => ({
                    value: variant.variantId,
                    label: `${variant.dishName} - ${variant.variantName}`,
                  }))
                "
                name="dishVariantId"
                empty-label="Keine Gerichte gefunden"
              />
              <div class="fieldset-label">
                Welches Gericht wurde serviert?
              </div>
            </fieldset>
            <div class="mt-2 flex gap-2">
              <button type="submit" class="btn btn-primary">
                Erstellen
              </button>
              <label class="label text-base-content">
                <input
                  v-model="closeSwitch"
                  type="checkbox"
                  class="checkbox checkbox-sm"
                >
                Nach Erstellung schließen
              </label>
            </div>
          </form>
        </div>
      </div>
    </template>
  </VueFinalModal>
</template>
