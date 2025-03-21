<script lang="ts" setup>
import type { Dish, ServeEvent } from '@nimec/hono-api';
import { useModal } from 'vue-final-modal';
import AddServeEventModal from '~/components/add-serve-event-modal.vue';
import rpcClient from '~/lib/rpc';

const { data: dishes } = useLazyAsyncData('dishes', async () => {
  const response = await rpcClient['list-dishes'].$get({
    query: {
      includeVariants: true,
    },
  });

  if (response.ok) {
    return (await response.json()) satisfies Dish[];
  }

  return undefined;
});

const { data: serveEvents } = useLazyAsyncData('serveEvents', async () => {
  const response = await rpcClient['list-serve-events'].$get({
    query: {
      includeDishVariant: true,
    },
  });

  if (response.ok) {
    return (await response.json()) satisfies ServeEvent[];
  }

  return undefined;
});

async function handleAddDishVariantCreation({
  date,
  dishVariantId,
}: {
  date: string;
  dishVariantId: string;
}) {
  const response = await rpcClient['serve-dish-variant'].$post({
    json: {
      dishVariantId,
      servedAt: date,
    },
  });

  if (response.ok) {
    // eslint-disable-next-line @cspell/spellchecker
    push.success('Gerichtshistorie erfolgreich erstellt');
    refreshNuxtData('serveEvents');
  } else {
    // eslint-disable-next-line @cspell/spellchecker
    push.error('Fehler beim Erstellen der Gerichtshistorie');
  }
}

const { open: openAddServeEventModal } = useModal({
  component: AddServeEventModal,
  attrs: {
    dishes: dishes.value ?? [],
    onSubmitted: handleAddDishVariantCreation,
  },
});
</script>

<template>
  <main>
    calendar

    <button class="btn btn-primary" @click="openAddServeEventModal">
      Add Serve Event
    </button>

    <pre>{{ JSON.stringify(serveEvents, undefined, 2) }}</pre>
  </main>
</template>
