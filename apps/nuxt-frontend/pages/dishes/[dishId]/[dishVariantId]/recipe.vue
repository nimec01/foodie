<script lang="ts" setup>
import type { Dish, DishVariant, ServeEvent } from '@nimec/hono-api';

const rpcClient = useRPC();

const { params } = useRoute();

const { data: dish, status } = useLazyAsyncData(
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

const variantDetails = computed(() => {
  const variant = dish.value?.variants.find(
    variant_ => variant_.id === params.dishVariantId,
  );

  if (!variant) {
    return undefined;
  }

  return variant;
});

const parsedRecipe: ComputedRef<string | undefined> = computed(() => {
  const variant = variantDetails.value;

  if (!variant) {
    return undefined;
  }

  if (!variant.recipe) {
    return undefined;
  }

  return variant.recipe;
});
</script>

<template>
  <div class="h-full flex flex-col ">
    <PreviousPageLink :to="`/dishes/${params.dishId}`" classes="text-gray-500">
      Zurück
    </PreviousPageLink>
    <section v-show="status === 'pending'">
      <Delayed :delay="200">
        <p
          class="col-span-full px-8 py-16 text-center text-2xl font-bold italic"
        >
          Rezept wird geladen
          <span class="loading loading-dots loading-md" />
        </p>
      </Delayed>
    </section>
    <main
      v-show="status === 'success'"
      class="@container grow flex flex-col gap-4"
    >
      <Head>
        <Title>
          Foodie - Rezept für {{ dish?.name }} -
          {{ variantDetails?.name }}
        </Title>
      </Head>
      <h1 class="text-3xl font-bold">
        Rezept für {{ dish?.name }} - {{ variantDetails?.name }}
      </h1>
      <section class="grow">
        <LexicalEditor :readonly="true" :editor-state="parsedRecipe">
          <template #placeholder>
            Hier eingeben ...
          </template>
        </LexicalEditor>
      </section>
      <section>
        <NuxtLink
          class="btn btn-secondary"
          :to="
            `/dishes/${
              params.dishId
            }/${
              params.dishVariantId
            }/edit-recipe`
          "
        >
          <Icon name="heroicons:pencil-square-20-solid" />
          Rezept bearbeiten
        </NuxtLink>
      </section>
    </main>
  </div>
</template>
