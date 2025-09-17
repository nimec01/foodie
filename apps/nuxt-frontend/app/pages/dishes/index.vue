<script lang="ts" setup>
import type { Dish, DishType } from '@nimec/hono-api';

const rpcClient = useRPC();

const searchText = ref<string>('');
const dishType = ref<DishType | undefined>(undefined);
const sortBy = ref<'name' | 'createdAt' | 'lastServedAt'>('name');
const sortOrder = ref<'asc' | 'desc'>('asc');

const { data: dishes, status } = useLazyAsyncData(
  async () => {
    const response = await rpcClient['list-dishes'].$get({
      query: {
        nameIncludes: searchText.value,
        type: dishType.value,
        sortBy: sortBy.value,
        sortOrder: sortOrder.value,
        includeLastServedDate: sortBy.value === 'lastServedAt',
      },
    });

    if (response.ok) {
      return (await response.json()) satisfies Dish[];
    }

    return undefined;
  },
  {
    watch: [searchText, dishType, sortBy, sortOrder],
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

function handleSortChange(value: string) {
  const [newSortBy, newSortOrder] = value.split('-') as ['name' | 'createdAt' | 'lastServedAt', 'asc' | 'desc'];
  sortBy.value = newSortBy;
  sortOrder.value = newSortOrder;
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
        <div class="dropdown">
          <div tabindex="0" role="button" class="btn btn-sm btn-neutral">
            <Icon name="heroicons:bars-arrow-down-20-solid" />
            Sortierung
            <Icon name="heroicons:chevron-down-20-solid" />
          </div>
          <ul tabindex="0" class="dropdown-content menu bg-base-200 rounded-box z-[1] w-52 p-2 shadow">
            <li>
              <button
                :class="{ active: sortBy === 'name' && sortOrder === 'asc' }"
                @click="handleSortChange('name-asc')"
              >
                Name (A-Z)
              </button>
            </li>
            <li>
              <button
                :class="{ active: sortBy === 'name' && sortOrder === 'desc' }"
                @click="handleSortChange('name-desc')"
              >
                Name (Z-A)
              </button>
            </li>
            <li>
              <button
                :class="{ active: sortBy === 'createdAt' && sortOrder === 'asc' }"
                @click="handleSortChange('createdAt-asc')"
              >
                Erstellungsdatum (Älteste zuerst)
              </button>
            </li>
            <li>
              <button
                :class="{ active: sortBy === 'createdAt' && sortOrder === 'desc' }"
                @click="handleSortChange('createdAt-desc')"
              >
                Erstellungsdatum (Neueste zuerst)
              </button>
            </li>
            <li>
              <button
                :class="{ active: sortBy === 'lastServedAt' && sortOrder === 'asc' }"
                @click="handleSortChange('lastServedAt-asc')"
              >
                Zuletzt serviert (Älteste zuerst)
              </button>
            </li>
            <li>
              <button
                :class="{ active: sortBy === 'lastServedAt' && sortOrder === 'desc' }"
                @click="handleSortChange('lastServedAt-desc')"
              >
                Zuletzt serviert (Neueste zuerst)
              </button>
            </li>
          </ul>
        </div>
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
