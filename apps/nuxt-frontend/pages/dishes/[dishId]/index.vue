<script lang="ts" setup>
import type { Dish, DishVariant, ServeEvent } from '@nimec/hono-api';
import { flatMap } from 'lodash';
import rpcClient from '~/lib/rpc';

const { params } = useRoute();

const deleteDialog = useTemplateRef('delete_dish_modal');

const { data: dish } = useLazyAsyncData('dishDetails', async () => {
  const response = await rpcClient['get-dish-details'].$get({
    query: {
      id: params.dishId as string,
    },
  });

  if (response.ok) {
    return (await response.json()) satisfies Dish;
  }

  throw new Error('Failed to fetch dish details');
});

const serveHistory = computed<{ date: Date; variantName: string }[]>(() =>
  flatMap(
    dish.value?.variants ?? [],
    (variant: DishVariant & { serveEvents: ServeEvent[] }) =>
      variant.serveEvents.map((serveEvent) => ({
        date: new Date(serveEvent.servedAt),
        variantName: variant.name,
      }))
  )
);

async function handleDishDeletion() {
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
</script>

<template>
  <div>
    <main class="flex flex-col gap-8">
      <div class="card lg:card-side bg-success text-success-content shadow-sm">
        <div class="card-body">
          <h2 class="card-title text-2xl">{{ dish?.name }}</h2>
          <p>{{ dish?.description }}</p>
          <div class="card-actions justify-end">
            <button
              class="btn btn-error btn-square"
              @click="deleteDialog?.showModal()"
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
            class="card w-fit bg-primary text-primary-content card-sm shadow-sm"
          >
            <div class="card-body">
              <h2 class="card-title">{{ variant.name }}</h2>
              <p>
                {{ variant.description }}
              </p>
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
            </div>
          </div>
        </div>
      </section>
    </main>
    <dialog ref="delete_dish_modal" class="modal">
      <div class="modal-box">
        <h3 class="text-lg font-bold">Bist du dir sicher?</h3>
        <p class="py-4">
          Möchtest du wirklich das Gericht
          <span class="font-bold">{{ dish?.name }}</span> löschen?
        </p>
        <div class="modal-action">
          <form method="dialog" class="flex gap-2">
            <button class="btn btn-error" @click="handleDishDeletion">
              Ja, löschen!
            </button>
            <button class="btn">Nein</button>
          </form>
        </div>
      </div>
    </dialog>
  </div>
</template>
