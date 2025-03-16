<script lang="ts" setup>
import type { DishType } from '@nimec/hono-api';
import rpcClient from '~/lib/rpc';

const submitted = ref(false);
const submitSuccess = ref(false);

async function handleSubmit(event: Event) {
  const formData = new FormData(event.target as HTMLFormElement);
  const name = formData.get('name') as string;
  const type = formData.get('type') as DishType;
  const description = formData.get('description') as string | undefined;

  const response = await rpcClient['create-dish'].$post({
    json: {
      name,
      type,
      description,
    },
  });

  submitted.value = true;
  submitSuccess.value = response.ok;
}
</script>

<template>
  <main class="@container flex flex-col max-h-full">
    <h1 class="text-3xl font-bold">Gericht erstellen</h1>
    <form class="mt-4" @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 @min-md:grid-cols-2 gap-2">
        <fieldset class="fieldset">
          <legend class="fieldset-legend text-base">Name des Gerichts</legend>
          <input
            type="text"
            class="input validator w-full"
            placeholder="z. B. Nudelsuppe"
            name="name"
            required
          />
          <div class="validator-hint">
            Ein Name muss aus mindestens einem Zeichen bestehen.
          </div>
        </fieldset>
        <fieldset class="fieldset">
          <legend class="fieldset-legend text-base">Typ des Gerichts</legend>
          <select class="select validator w-full" name="type">
            <option value="breakfast">Frühstücksgericht</option>
            <option value="lunch" selected>Mittagsgericht</option>
            <option value="dinner">Abendgericht</option>
          </select>
        </fieldset>
        <fieldset class="fieldset @min-md:col-span-2">
          <legend class="fieldset-legend text-base">Beschreibung</legend>
          <textarea
            class="textarea validator h-24 w-full"
            placeholder="z. B. eine Besonderheit in der Rezeptur"
            name="description"
          ></textarea>
          <div class="fieldset-label">Optional</div>
        </fieldset>
      </div>
      <div class="mt-4 flex gap-2">
        <button type="submit" class="btn btn-primary">Erstellen</button>
        <button type="reset" class="btn btn-soft btn-secondary">
          Felder leeren
        </button>
      </div>
    </form>
    <div
      v-if="submitted && submitSuccess"
      role="alert"
      class="alert alert-success my-4"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6 shrink-0 stroke-current"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>Das Gericht wurde erstellt!</span>
    </div>
    <div
      v-if="submitted && !submitSuccess"
      role="alert"
      class="alert alert-error my-4"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6 shrink-0 stroke-current"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>Beim Erstellen des Gerichts ist ein Fehler aufgetreten!</span>
    </div>
  </main>
</template>
