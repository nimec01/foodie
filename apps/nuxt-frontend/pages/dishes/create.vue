<script lang="ts" setup>
import type { DishType } from '@nimec/hono-api';

const rpcClient = useRPC();

async function handleSubmit(event: Event) {
  const formData = new FormData(event.target as HTMLFormElement);
  const name = formData.get('name') as string;
  const type = formData.get('type') as DishType;
  const description = formData.get('description') as string | undefined;

  const response = await rpcClient['create-dish'].$post({
    json: {
      name: name.trim(),
      type,
      description,
    },
  });

  if (response.ok) {
    // eslint-disable-next-line @cspell/spellchecker
    push.success('Gericht wurde erfolgreich erstellt.');
    await refreshNuxtData(['dishes']);
  } else {
    // eslint-disable-next-line @cspell/spellchecker
    push.error('Gericht konnte nicht erstellt werden.');
  }
}
</script>

<template>
  <main class="@container flex flex-col max-h-full">
    <Head>
      <Title>Foodie - Gericht erstellen</Title>
    </Head>
    <h1 class="text-3xl font-bold">
      Gericht erstellen
    </h1>
    <form class="mt-4" @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 @min-md:grid-cols-2 gap-2">
        <fieldset class="fieldset">
          <legend class="fieldset-legend text-base">
            Name des Gerichts
          </legend>
          <input
            type="text"
            class="input validator w-full"
            placeholder="z. B. Nudelsuppe"
            name="name"
            required
          >
          <div class="validator-hint">
            Ein Name muss aus mindestens einem Zeichen bestehen.
          </div>
        </fieldset>
        <fieldset class="fieldset">
          <legend class="fieldset-legend text-base">
            Typ des Gerichts
          </legend>
          <Select
            :options="[
              // eslint-disable-next-line @cspell/spellchecker
              { value: 'breakfast', label: 'Frühstücksgericht' },
              // eslint-disable-next-line @cspell/spellchecker
              { value: 'lunch', label: 'Mittagsgericht' },
              // eslint-disable-next-line @cspell/spellchecker
              { value: 'dinner', label: 'Abendgericht' },
            ]"
            name="type"
            default-value="lunch"
          />
        </fieldset>
        <fieldset class="fieldset @min-md:col-span-2">
          <legend class="fieldset-legend text-base">
            Beschreibung
          </legend>
          <textarea
            class="textarea validator h-24 w-full"
            placeholder="z. B. eine Besonderheit in der Rezeptur"
            name="description"
          />
          <div class="fieldset-label">
            Optional
          </div>
        </fieldset>
      </div>
      <div class="mt-4 flex gap-2">
        <button type="submit" class="btn btn-primary">
          Erstellen
        </button>
        <button type="reset" class="btn btn-soft btn-secondary">
          Felder leeren
        </button>
      </div>
    </form>
  </main>
</template>
