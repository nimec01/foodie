<script lang="ts" setup>
import type { Dish } from '@nimec/hono-api';
import type { FilterOptions } from '~/lib/types';
import { useStorage } from '@vueuse/core';
import DishListOptionBar from '~/components/dish/dish-list-option-bar.vue';

const rpcClient = useRPC();

const filterOptions = useStorage<FilterOptions>('foodie-dish-query-filter', {
  searchText: '',
  type: undefined,
  sortKey: 'name',
  sortOrder: 'asc',
});

const { data: dishes, status } = useLazyAsyncData(
  async () => {
    const response = await rpcClient.dish.$get({
      query: {
        nameIncludes: filterOptions.value.searchText,
        type: filterOptions.value.type,
        sortBy: filterOptions.value.sortKey,
        sortOrder: filterOptions.value.sortOrder,
        includeLastServedDate: true,
      },
    });

    if (response.ok) {
      return (await response.json()) as (Dish & { variantAmount: number })[];
    }

    return undefined;
  },
  {
    watch: [filterOptions],
    server: false,
  },
);
</script>

<template>
  <main class="@container container mx-auto p-6 min-h-full">
    <Head>
      <Title>Foodie - Gerichte</Title>
    </Head>
    <div class="sticky top-0 z-20 -mt-6 pt-6 pb-4 bg-base-200">
      <h1 class="text-3xl font-bold mb-4">
        Gerichte
      </h1>
      <DishListOptionBar v-model="filterOptions" />
    </div>
    <div
      class="grid grid-cols-3 @max-lg:grid-cols-1 gap-4 grow"
    >
      <Delayed v-if="status === 'pending'" :delay="200">
        <p
          class="col-span-full px-8 py-16 text-center text-2xl font-bold italic"
        >
          Gerichte werden geladen
          <span class="loading loading-dots loading-md" />
        </p>
      </Delayed>
      <p
        v-if="status === 'success' && dishes?.length === 0"
        class="col-span-full px-8 py-16 text-center text-2xl font-bold italic"
      >
        Keine Gerichte gefunden
      </p>
      <DishDetailsSmall
        v-for="dish in dishes"
        v-show="status === 'success'"
        :key="dish.id"
        :dish="dish"
      />
      <DishDetailsSmall
        v-for="dish in dishes"
        v-show="status === 'success'"
        :key="dish.id"
        :dish="dish"
      />
    </div>
  </main>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
