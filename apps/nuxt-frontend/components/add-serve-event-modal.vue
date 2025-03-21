<script setup lang="ts">
import type { Dish } from '@nimec/hono-api';
import { VueFinalModal } from 'vue-final-modal';
import { dateObjectToDateString } from '~/lib/utility';

const { dishes } = defineProps<{
  dishes: Dish[];
}>();

const variants = computed(() =>
  dishes.flatMap((dish) =>
    (dish.variants ?? []).map((variant) => ({
      variantId: variant.id,
      variantName: variant.name,
      dishName: dish.name,
    }))
  )
);

const emit = defineEmits<{
  (event: 'submitted', data: { date: string; dishVariantId: string }): void;
}>();

function handleFormSubmission(event: Event) {
  const formElement = event.target as HTMLFormElement;
  const formData = new FormData(formElement);

  const date = formData.get('date') as string;
  const dishVariantId = formData.get('dishVariantId') as string;

  emit('submitted', { date, dishVariantId });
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
            <h3 class="text-lg font-bold">Gerichtshistorie hinzufügen</h3>

            <fieldset class="fieldset">
              <legend class="fieldset-legend">Datum</legend>
              <input
                type="date"
                name="date"
                class="input w-full"
                :value="dateObjectToDateString(new Date())"
                required
              />
            </fieldset>
            <fieldset class="fieldset">
              <legend class="fieldset-legend">Gerichtsvariante</legend>
              <select class="select w-full" name="dishVariantId">
                <option
                  v-for="variant in variants"
                  :key="variant.variantId"
                  :value="variant.variantId"
                >
                  {{ variant.dishName }} - {{ variant.variantName }}
                </option>
              </select>
            </fieldset>
            <div class="mt-2 flex gap-2">
              <button type="submit" class="btn btn-primary">Erstellen</button>
            </div>
          </form>
        </div>
      </div>
    </template>
  </VueFinalModal>
</template>
