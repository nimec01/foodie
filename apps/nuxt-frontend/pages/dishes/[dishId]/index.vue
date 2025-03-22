<script lang="ts" setup>
import { useConfirm } from '#imports';
import type { Dish, DishVariant, ServeEvent } from '@nimec/hono-api';

import { useModal } from 'vue-final-modal';
import CreateDishVariantModal from '~/components/create-dish-variant-modal.vue';
import rpcClient from '~/lib/rpc';

const { params } = useRoute();

const confirm = useConfirm();

const { data: dish } = useLazyAsyncData('dishDetails', async () => {
  const response = await rpcClient['get-dish-details'].$get({
    query: {
      id: params.dishId as string,
    },
  });

  if (response.ok) {
    return (await response.json()) as Omit<Dish, 'variants'> & {
      variants: (DishVariant & { serveEvents: ServeEvent[] })[];
    };
  }

  throw new Error('Failed to fetch dish details');
});

const serveHistory = computed(() =>
  (dish.value?.variants ?? []).flatMap(
    (variant: DishVariant & { serveEvents: ServeEvent[] }) =>
      variant.serveEvents.map((serveEvent) => ({
        date: new Date(serveEvent.servedAt),
        variantName: variant.name,
        id: serveEvent.id,
      }))
  )
);

async function handleDishDeletion() {
  const accepted = await confirm({
    // eslint-disable-next-line @cspell/spellchecker
    title: 'Bist du dir sicher?',
    // eslint-disable-next-line @cspell/spellchecker
    message: `Möchtest du wirklich das Gericht <span class="font-bold">${dish.value!.name}</span> löschen?`,
    // eslint-disable-next-line @cspell/spellchecker
    confirmButtonText: 'Ja, löschen',
    // eslint-disable-next-line @cspell/spellchecker
    cancelButtonText: 'Abbrechen',
  });

  if (accepted) {
    const response = await rpcClient['delete-dish'].$post({
      json: {
        id: dish.value!.id,
      },
    });

    if (response.ok) {
      await navigateTo('/dishes');
      // eslint-disable-next-line @cspell/spellchecker
      push.success('Gericht erfolgreich gelöscht');
    } else {
      // eslint-disable-next-line @cspell/spellchecker
      push.error('Fehler beim Löschen des Gerichts');
    }
  }
}

async function handleVariantCreation({
  name,
  description,
}: {
  name: string;
  description?: string;
}) {
  const response = await rpcClient['add-dish-variant'].$post({
    json: {
      dishId: dish.value!.id,
      name,
      description,
    },
  });

  if (response.ok) {
    // eslint-disable-next-line @cspell/spellchecker
    push.success('Gerichtsvariante erfolgreich erstellt');
    refreshNuxtData('dishDetails');
  } else {
    // eslint-disable-next-line @cspell/spellchecker
    push.error('Fehler beim Erstellen der Gerichtsvariante');
  }
}

async function handleVariantDeletion(dishVariant: DishVariant) {
  const accepted = await confirm({
    // eslint-disable-next-line @cspell/spellchecker
    title: 'Bist du dir sicher?',
    // eslint-disable-next-line @cspell/spellchecker
    message: `Möchtest du wirklich die Variante <span class="font-bold">${dishVariant.name}</span> löschen?`,
    // eslint-disable-next-line @cspell/spellchecker
    confirmButtonText: 'Ja, löschen',
    // eslint-disable-next-line @cspell/spellchecker
    cancelButtonText: 'Abbrechen',
  });

  if (accepted) {
    const response = await rpcClient['delete-dish-variant'].$post({
      json: {
        id: dishVariant.id,
      },
    });

    if (response.ok) {
      // eslint-disable-next-line @cspell/spellchecker
      push.success('Variante erfolgreich gelöscht');
      refreshNuxtData('dishDetails');
    } else {
      // eslint-disable-next-line @cspell/spellchecker
      push.error('Fehler beim Löschen der Variante');
    }
  }
}

async function handleServeEventDeletion(serveEvent: {
  date: Date;
  variantName: string;
  id: string;
}) {
  const accepted = await confirm({
    // eslint-disable-next-line @cspell/spellchecker
    title: 'Bist du dir sicher?',
    // eslint-disable-next-line @cspell/spellchecker
    message: `Möchtest du wirklich die Servierung von <span class="font-bold">${serveEvent.variantName}</span> am <span class="font-bold">${serveEvent.date.toLocaleDateString(
      'de-DE',
      {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }
      // eslint-disable-next-line @cspell/spellchecker
    )}</span> löschen?`,
    // eslint-disable-next-line @cspell/spellchecker
    confirmButtonText: 'Ja, löschen',
    // eslint-disable-next-line @cspell/spellchecker
    cancelButtonText: 'Abbrechen',
  });

  if (accepted) {
    const response = await rpcClient['delete-serve-event'].$post({
      json: {
        id: serveEvent.id,
      },
    });

    if (response.ok) {
      // eslint-disable-next-line @cspell/spellchecker
      push.success('Gerichtshistorie erfolgreich gelöscht');
      refreshNuxtData('dishDetails');
    } else {
      // eslint-disable-next-line @cspell/spellchecker
      push.error('Fehler beim Löschen der Gerichtshistorie');
    }
  }
}

const { open: openCreateDishDialog } = useModal({
  component: CreateDishVariantModal,
  attrs: {
    onSubmitted: handleVariantCreation,
  },
});
</script>

<template>
  <div>
    <main class="flex flex-col gap-8">
      <div class="card lg:card-side bg-success text-success-content shadow-sm">
        <div class="card-body">
          <h2 class="card-title text-2xl">{{ dish?.name }}</h2>
          <p>{{ dish?.description }}</p>
          <div class="card-actions justify-end">
            <button class="btn btn-primary" @click="openCreateDishDialog">
              Variante hinzufügen
            </button>
            <button
              class="btn btn-error btn-square"
              @click="handleDishDeletion"
            >
              <Icon name="heroicons:trash-20-solid" />
            </button>
          </div>
        </div>
      </div>
      <section>
        <h3 class="text-2xl font-bold">Varianten</h3>
        <div class="mt-2 flex gap-2">
          <p
            v-if="(dish?.variants || []).length === 0"
            class="text-center italic"
          >
            Keine Varianten vorhanden
          </p>
          <div
            v-for="variant in dish?.variants"
            :key="variant.id"
            class="card min-w-24 w-fit bg-primary text-primary-content card-sm shadow-sm"
          >
            <div class="card-body">
              <h2 class="card-title">{{ variant.name }}</h2>
              <p>
                {{ variant.description }}
              </p>
              <div class="card-actions">
                <button
                  class="btn btn-sm btn-error"
                  @click="() => handleVariantDeletion(variant)"
                >
                  <Icon name="heroicons:trash-20-solid" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <h3 class="text-2xl font-bold">Verlauf</h3>
        <div class="mt-2 flex gap-2">
          <p
            v-if="(serveHistory || []).length === 0"
            class="text-center italic"
          >
            Keine Varianten bisher serviert
          </p>
          <div
            v-for="serveEvent in serveHistory.sort(
              (a, b) => b.date.getTime() - a.date.getTime()
            )"
            :key="serveEvent.date.getTime()"
            class="card w-fit bg-primary text-primary-content card-sm shadow-sm"
          >
            <div class="card-body">
              <h2 class="card-title">
                {{
                  serveEvent.date.toLocaleDateString('de-DE', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                  })
                }}
              </h2>
              <p>
                {{ serveEvent.variantName }}
              </p>
              <div class="card-actions">
                <button
                  class="btn btn-sm btn-error"
                  @click="() => handleServeEventDeletion(serveEvent)"
                >
                  <Icon name="heroicons:trash-20-solid" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>
