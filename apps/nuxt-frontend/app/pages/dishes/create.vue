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
    push.success('Gericht wurde erfolgreich erstellt.');
  } else {
    push.error('Gericht konnte nicht erstellt werden.');
  }
}
</script>

<template>
  <div class="@container container mx-auto p-6 min-h-full">
    <PreviousPageLink to="/dishes">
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
