<script lang="ts" setup>
import type { Dish, DishType } from '@nimec/hono-api';

const rpcClient = useRPC();

const searchText = ref<string>('');
const dishType = ref<DishType | undefined>(undefined);

const { data: dishes, status } = useLazyAsyncData(
  async () => {
    const response = await rpcClient['list-dishes'].$get({
      query: {
        nameIncludes: searchText.value,
        type: dishType.value,
      },
    });

    if (response.ok) {
      return (await response.json()) satisfies Dish[];
    }

    return undefined;
  },
  {
    watch: [searchText, dishType],
    server: false,
  },
);

function handleTypeFilterChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target?.type === 'reset') {
    dishType.value = undefined;
  } else if (target.type === 'radio') {
    dishType.value = target.value as DishType;
  }
}
</script>

<template>
  <main class="@container flex flex-col max-h-full">
    <Head>
      <Title>Foodie - Gerichte</Title>
    </Head>
    <h1 class="text-3xl font-bold">
      Gerichte
    </h1>
    <div class="mt-4 flex flex-col gap-2">
      <label class="input w-full">
        <Icon name="heroicons:magnifying-glass-20-solid" />
        <input
          v-model="searchText"
          type="search"
          class="grow"
          placeholder="Gericht suchen"
        >
      </label>
      <div class="flex @max-lg:flex-col gap-1">
        <form class="filter">
          <input
            class="btn btn-neutral btn-sm btn-square btn-soft"
            type="reset"
            value="×"
            @click="handleTypeFilterChange"
          >
          <input
            class="btn btn-neutral btn-sm"
            type="radio"
            name="dishType"
            value="breakfast"
            aria-label="Frühstücksgericht"
            @change="handleTypeFilterChange"
          >
          <input
            class="btn btn-neutral btn-sm"
            type="radio"
            name="dishType"
            value="lunch"
            aria-label="Mittagsgericht"
            @change="handleTypeFilterChange"
          >
          <input
            class="btn btn-neutral btn-sm"
            type="radio"
            name="dishType"
            value="dinner"
            aria-label="Abendgericht"
            @change="handleTypeFilterChange"
          >
        </form>
        <div class="grow" />
        <NuxtLink class="btn btn-sm btn-accent" to="/dishes/create">
          <Icon name="heroicons:plus-circle-20-solid" />
          Gericht erstellen
        </NuxtLink>
      </div>
    </div>
    <div
      class="mt-4 grid grid-cols-3 @max-lg:grid-cols-1 gap-4 grow overflow-auto"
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
      <dish-card-small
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
