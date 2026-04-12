<script lang="ts" setup>
import type { Dish, DishType, DishVariant, ServeEvent } from '@nimec/hono-api';

const rpcClient = useRPC();

const { params } = useRoute();

const { data: dish, status } = useLazyAsyncData(
  async () => {
    const response = await rpcClient.dish[':id'].$get({
      param: {
        id: params.dishId as string,
      },
    });

    if (response.ok) {
      return (await response.json()) as Omit<Dish, 'variants'> & {
        variants: (DishVariant & { serveEvents: ServeEvent[] })[];
      };
    }

    return undefined;
  },
  {
    server: false,
  },
);

async function handleSubmit({ name, type, description }: {
  name: string;
  type: DishType;
  description: string | undefined;
}) {
  const response = await rpcClient.dish[':id'].$post({
    param: {
      id: params.dishId as string,
    },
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
    <PreviousPageLink :to="`/dishes/${params.dishId}`">
      Zurück
    </PreviousPageLink>
    <main class="@container flex flex-col max-h-full">
      <Head>
        <Title>Foodie - Gericht updaten</Title>
      </Head>
      <h1 class="text-3xl font-bold">
        Gericht updaten
      </h1>
      <p v-show="status === 'pending'">
        Lade Gericht ...
      </p>
      <FormsCreateUpdateDish v-if="status === 'success'" type="update" :dish="dish as (Dish | undefined)" @submit="handleSubmit" />
    </main>
  </div>
</template>
