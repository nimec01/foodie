<script lang="ts" setup>
import type { Dish, DishVariant, ServeEvent } from '@nimec/hono-api';
import { useConfirm } from '#imports';

import { useModal } from 'vue-final-modal';
import CreateUpdateDishVariantModal from '~/components/create-update-dish-variant-modal.vue';
import { formatDate } from '~/lib/utility';

const rpcClient = useRPC();

const { params } = useRoute();

const confirm = useConfirm();

const { data: dish, status, refresh: refreshDishDetails } = useLazyAsyncData(
  async () => {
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

    return undefined;
  },
  {
    server: false,
  },
);

const serveHistory = computed(() =>
  (dish.value?.variants ?? []).flatMap(
    (variant: DishVariant & { serveEvents: ServeEvent[] }) =>
      variant.serveEvents.map(serveEvent => ({
        date: new Date(serveEvent.servedAt),
        variantName: variant.name,
        id: serveEvent.id,
      })),
  ),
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
  isAvailableForRecommendations,
}: {
  name: string;
  description?: string;
  isAvailableForRecommendations: boolean;
}) {
  const response = await rpcClient['add-dish-variant'].$post({
    json: {
      dishId: dish.value!.id,
      name: name.trim(),
      description,
      isAvailableForRecommendations,
    },
  });

  if (response.ok) {
    // eslint-disable-next-line @cspell/spellchecker
    push.success('Gerichtsvariante erfolgreich erstellt');
    await refreshDishDetails();
  } else {
    // eslint-disable-next-line @cspell/spellchecker
    push.error('Fehler beim Erstellen der Gerichtsvariante');
  }
}

async function handleVariantUpdate(variantId: string, {
  name,
  description,
  isAvailableForRecommendations,
}: {
  name: string;
  description?: string;
  isAvailableForRecommendations: boolean;
}) {
  const response = await rpcClient['update-dish-variant'].$post({
    json: {
      id: variantId,
      updateValues: {
        name: name.trim(),
        description,
        isAvailableForRecommendations,
      },
    },
  });

  if (response.ok) {
    // eslint-disable-next-line @cspell/spellchecker
    push.success('Gerichtsvariante erfolgreich geändert');
    await refreshDishDetails();
  } else {
    // eslint-disable-next-line @cspell/spellchecker
    push.error('Fehler beim Ändern der Gerichtsvariante');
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
      await refreshDishDetails();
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
    message: `Möchtest du wirklich die Servierung von <span class="font-bold">${serveEvent.variantName}</span> am <span class="font-bold">${formatDate(serveEvent.date, 'de-DE')}</span> löschen?`,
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
      await refreshDishDetails();
    } else {
      // eslint-disable-next-line @cspell/spellchecker
      push.error('Fehler beim Löschen der Gerichtshistorie');
    }
  }
}

const { open: openDishVariantMenu, patchOptions: patchDishVariantMenu } = useModal({
  component: CreateUpdateDishVariantModal,
  attrs: {
    type: 'create',
    onSubmitted: handleVariantCreation,
  },
});

function openCreateDishVariantDialog() {
  patchDishVariantMenu({
    attrs: {
      type: 'create',
      onSubmitted: handleVariantCreation,
    },
  });
  openDishVariantMenu();
}

function openUpdateDishVariantDialog(variant: DishVariant) {
  patchDishVariantMenu({
    attrs: {
      type: 'update',
      variant,
      onSubmitted: (data) => {
        handleVariantUpdate(variant.id, data);
      },
    },
  });
  openDishVariantMenu();
}
</script>

<template>
  <div>
    <Head>
      <Title v-if="dish">
        Foodie - {{ dish.name }}
      </Title>
      <Title v-else>
        Foodie
      </Title>
    </Head>
    <PreviousPageLink to="/dishes">
      Zurück zu den Gerichten
    </PreviousPageLink>
    <main class="@container flex flex-col gap-8">
      <div v-show="status === 'pending'">
        <Delayed :delay="200">
          <p
            class="col-span-full px-8 py-16 text-center text-2xl font-bold italic"
          >
            Gericht wird geladen
            <span class="loading loading-dots loading-md" />
          </p>
        </Delayed>
      </div>
      <template v-if="status === 'success'">
        <div
          class="card lg:card-side bg-primary text-primary-content shadow-sm"
        >
          <div class="card-body">
            <h2 class="card-title text-2xl">
              {{ dish?.name }}
            </h2>
            <p>{{ dish?.description }}</p>
            <div class="card-actions justify-end">
              <NuxtLink class="btn btn-neutral" :to="`/dishes/${dish?.id}/edit`">
                <Icon name="heroicons:pencil-square-20-solid" />
                Bearbeiten
              </NuxtLink>
              <button class="btn btn-neutral" @click="openCreateDishVariantDialog">
                <Icon name="heroicons:plus-circle-20-solid" />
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
          <h3 class="text-2xl font-bold">
            Varianten
          </h3>
          <div class="mt-2 grid grid-cols-5 @max-lg:grid-cols-1 gap-2 overflow-y-auto max-h-80">
            <p
              v-if="(dish?.variants || []).length === 0"
              class="text-center italic"
            >
              Keine Varianten vorhanden
            </p>
            <div
              v-for="variant in dish?.variants"
              :key="variant.id"
              class="card w-full bg-primary/80 text-primary-content card-sm shadow-sm"
            >
              <div class="card-body">
                <h2 class="card-title">
                  <span class="whitespace-nowrap text-ellipsis overflow-hidden">{{ variant.name }}</span>
                </h2>
                <p class="line-clamp-3">
                  {{ variant.description }}
                </p>
                <div class="card-actions">
                  <NuxtLink
                    v-if="!!variant.recipe"
                    class="btn btn-sm btn-secondary"
                    :to="`/dishes/${dish?.id}/${variant.id}/recipe`"
                  >
                    <Icon name="heroicons:eye-20-solid" />
                    Rezept ansehen
                  </NuxtLink>
                  <NuxtLink
                    v-else
                    class="btn btn-sm btn-secondary"
                    :to="`/dishes/${dish?.id}/${variant.id}/edit-recipe`"
                  >
                    <Icon name="heroicons:pencil-square-20-solid" />
                    Rezept erstellen
                  </NuxtLink>

                  <CollapsedMenu :id="variant.id">
                    <template #menu-content="{ popoverId }">
                      <li>
                        <button
                          class="btn btn-sm btn-secondary"
                          :popovertarget="popoverId"
                          popovertargetaction="hide"
                          @click="() => openUpdateDishVariantDialog(variant)"
                        >
                          <Icon name="heroicons:pencil-square-20-solid" />
                          Bearbeiten
                        </button>
                      </li>
                      <li>
                        <button
                          class="btn btn-sm btn-error"
                          :popovertarget="popoverId"
                          popovertargetaction="hide"
                          @click="() => handleVariantDeletion(variant)"
                        >
                          <Icon name="heroicons:trash-20-solid" />
                          Delete
                        </button>
                      </li>
                    </template>
                  </CollapsedMenu>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <h3 class="text-2xl font-bold">
            Verlauf
          </h3>
          <div class="flex gap-2 overflow-x-auto py-2">
            <p
              v-if="(serveHistory || []).length === 0"
              class="text-center italic"
            >
              Keine Varianten bisher serviert
            </p>
            <div
              v-for="serveEvent in serveHistory.sort(
                (a, b) => b.date.getTime() - a.date.getTime(),
              )" :key="serveEvent.date.getTime()" class="p-4 bg-base-100 rounded-xl shadow-sm flex gap-2 min-w-64 w-64"
            >
              <div class="w-9 h-9">
                <Icon name="heroicons:calendar-days-20-solid" size="2.25rem" />
              </div>
              <div class="grow overflow-hidden">
                <p class="text-sm font-bold whitespace-nowrap overflow-hidden text-ellipsis">
                  {{ formatDate(serveEvent.date, 'de-DE') }}
                </p>
                <p class="text-xs whitespace-nowrap overflow-hidden text-ellipsis">
                  {{ serveEvent.variantName }}
                </p>
              </div>
              <button class="btn btn-soft btn-square btn-error w-9 h-9" @click="() => handleServeEventDeletion(serveEvent)">
                <Icon name="heroicons:trash-20-solid" />
              </button>
            </div>
          </div>
        </section>
      </template>
    </main>
  </div>
</template>
