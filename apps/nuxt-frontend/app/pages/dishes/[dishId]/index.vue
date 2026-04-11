<script lang="ts" setup>
import type { Dish, DishVariant, ServeEvent } from '@nimec/hono-api';
import { useConfirm } from '#imports';

import { useModal } from 'vue-final-modal';
import CreateUpdateDishVariantModal from '~/components/create-update-dish-variant-modal.vue';
import ServeEventList from '~/components/dish/serve-event-list.vue';
import DishVariantDetailsSmall from '~/components/dish/variant/dish-variant-details-small.vue';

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

    title: 'Bist du dir sicher?',

    message: `Möchtest du wirklich das Gericht <span class="font-bold">${dish.value!.name}</span> löschen?`,

    confirmButtonText: 'Ja, löschen',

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

      push.success('Gericht erfolgreich gelöscht');
    } else {
      push.error('Fehler beim Löschen des Gerichts');
    }
  }
}

const { open: openDishVariantMenu, patchOptions: patchDishVariantMenu, close: closeVariantMenu } = useModal({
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
    push.success('Gerichtsvariante erfolgreich erstellt');
    await refreshDishDetails();
    closeVariantMenu();
  } else {
    push.error('Fehler beim Erstellen der Gerichtsvariante');
  }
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
    push.success('Gerichtsvariante erfolgreich geändert');
    await refreshDishDetails();
    closeVariantMenu();
  } else {
    push.error('Fehler beim Ändern der Gerichtsvariante');
  }
}
</script>

<template>
  <div class="@container container mx-auto p-6 min-h-full">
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
    <main class="@container grid grid-cols-4 gap-8">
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
          class="card lg:card-side bg-primary text-primary-content shadow-sm col-span-full"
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
        <!-- Variants -->
        <section class="col-span-3 @max-lg:col-span-full">
          <h3 class="text-2xl font-bold">
            Varianten
          </h3>
          <div class="mt-2 grid grid-cols-3 @max-lg:grid-cols-1 gap-4 overflow-y-auto">
            <p
              v-if="(dish?.variants || []).length === 0"
              class="text-center italic"
            >
              Keine Varianten vorhanden
            </p>
            <DishVariantDetailsSmall
              v-for="variant in dish?.variants"
              :key="variant.id"
              :dish-id="dish!.id"
              :variant="variant"
              @variant-added="() => refreshDishDetails()"
              @variant-deleted="() => refreshDishDetails()"
              @user-prompt-update-dialog="openUpdateDishVariantDialog"
            />
          </div>
        </section>
        <!-- History -->
        <section class="@max-lg:col-span-full">
          <h3 class="text-2xl font-bold">
            Verlauf
          </h3>
          <ServeEventList :serve-history="serveHistory" @event-deleted="() => refreshDishDetails()" />
        </section>
      </template>
    </main>
  </div>
</template>
