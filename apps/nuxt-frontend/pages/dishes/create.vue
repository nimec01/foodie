<script lang="ts" setup>
import type { DishType } from '@nimec/hono-api';

const rpcClient = useRPC();

async function handleSubmit({ name, type, description }: {
  name: string;
  type: DishType;
  description: string | undefined;
}) {
  const response = await rpcClient['create-dish'].$post({
    json: {
      name: name.trim(),
      type,
      description: description?.trim(),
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
  <div>
    <PreviousPageLink to="/dishes" classes="text-gray-500">
      Zu den Gerichten
    </PreviousPageLink>
    <main class="@container flex flex-col max-h-full">
      <Head>
        <Title>Foodie - Gericht erstellen</Title>
      </Head>
      <h1 class="text-3xl font-bold">
        Gericht erstellen
      </h1>
      <FormsCreateUpdateDish type="create" @submit="handleSubmit" />
    </main>
  </div>
</template>
