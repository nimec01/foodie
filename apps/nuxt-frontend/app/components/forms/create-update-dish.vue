<script lang="ts" setup>
import type { Dish, DishType } from '@nimec/hono-api';

const { dish } = defineProps<{
  type: 'create' | 'update';
  dish?: Dish;
}>();

const emit = defineEmits<{
  (e: 'submit', formData: FormData): void;
}>();

interface FormData {
  name: string;
  type: DishType;
  description: string | undefined;
}

const initialFormData = ref<FormData>({
  name: '',
  type: 'lunch',
  description: '',
});

const formData = ref<FormData>({ ...initialFormData.value });

watch(() => dish, (newDish) => {
  if (newDish) {
    initialFormData.value = {
      name: newDish.name,
      type: newDish.type,
      description: newDish.description as string | undefined,
    };
    formData.value = {
      name: newDish.name,
      type: newDish.type,
      description: newDish.description as string | undefined,
    };
  }
}, { immediate: true, deep: true });

async function handleSubmit() {
  emit('submit', formData.value);
}

async function handleReset() {
  formData.value = { ...initialFormData.value };
}
</script>

<template>
  <form class="mt-4" @submit.prevent="handleSubmit">
    <div class="grid grid-cols-1 @min-md:grid-cols-2 gap-2">
      <fieldset class="fieldset">
        <legend class="fieldset-legend text-base">
          Name des Gerichts
        </legend>
        <input
          v-model="formData.name"
          type="text"
          class="input validator w-full"
          placeholder="z. B. Nudelsuppe"
          name="name"
          required
        >
        <div class="fieldset-label">
          Wie heißt das Gericht?
        </div>
        <div class="validator-hint">
          Ein Name muss aus mindestens einem Zeichen bestehen.
        </div>
      </fieldset>
      <fieldset class="fieldset">
        <legend class="fieldset-legend text-base">
          Typ des Gerichts
        </legend>
        <!-- TODO: Use default daisyui select -->
        <Select
          v-model:selected-value="formData.type"
          :options="[
            // eslint-disable-next-line @cspell/spellchecker
            { value: 'breakfast', label: 'Frühstücksgericht' },
            // eslint-disable-next-line @cspell/spellchecker
            { value: 'lunch', label: 'Mittagsgericht' },
            // eslint-disable-next-line @cspell/spellchecker
            { value: 'dinner', label: 'Abendgericht' },
          ]"
          name="type"
        />
        <div class="fieldset-label">
          Wann wird dieses Gericht serviert?
        </div>
      </fieldset>
      <fieldset class="fieldset @min-md:col-span-2">
        <legend class="fieldset-legend text-base">
          Beschreibung
        </legend>
        <textarea
          v-model="formData.description"
          class="textarea validator h-24 w-full"
          placeholder="z. B. eine Besonderheit in der Rezeptur"
          name="description"
        />
        <div class="fieldset-label">
          (Optional) Weitere Informationen zu diesem Gericht
        </div>
      </fieldset>
    </div>
    <div class="mt-4 flex gap-2">
      <button type="submit" class="btn btn-primary">
        <!-- eslint-disable-next-line @cspell/spellchecker -->
        {{ type === "create" ? "Erstellen" : "Speichern" }}
      </button>
      <button type="button" class="btn btn-soft btn-secondary" @click="handleReset">
        Felder zurücksetzen
      </button>
    </div>
  </form>
</template>
