<script lang="ts" setup>
import type { FilterOptions } from '~/lib/types';

const { modelValue } = defineProps<{
  modelValue: FilterOptions;
}>();

const emit = defineEmits<{
  (event: 'update:modelValue', value: FilterOptions): void;
}>();

const searchText = ref<FilterOptions['searchText']>(modelValue.searchText);
const typeFilter = ref<FilterOptions['type']>(modelValue.type);
const sortKey = ref<FilterOptions['sortKey']>(modelValue.sortKey);
const sortOrder = ref<FilterOptions['sortOrder']>(modelValue.sortOrder);

const filterOptions = computed<FilterOptions>(() => ({
  searchText: searchText.value,
  type: typeFilter.value,
  sortKey: sortKey.value,
  sortOrder: sortOrder.value,
}));

watch(filterOptions, (newOptions) => {
  emit('update:modelValue', newOptions);
}, { deep: true });

function updateTypeFilter(newType: FilterOptions['type']) {
  typeFilter.value = newType;
}
</script>

<template>
  <div>
    <div class="flex h-10 gap-2">
      <label class="input w-full grow">
        <Icon name="heroicons:magnifying-glass-20-solid" />
        <input
          v-model="searchText"
          type="search"
          class="grow"
          placeholder="Gericht suchen"
        >
      </label>
      <NuxtLink class="btn btn-sm btn-accent h-full" to="/dishes/create">
        <Icon name="heroicons:plus-circle-20-solid" />
        <span class="@max-lg:hidden">
          Gericht erstellen
        </span>
      </NuxtLink>
    </div>
    <details class="mt-2 border border-control rounded-lg bg-base-100 open:[&_summary]:border-b text-sm">
      <summary class="w-full list-none h-10 box-content border-control text-center place-content-center cursor-pointer font-semibold select-none">
        Suchoptionen ein- / ausblenden
      </summary>
      <div class="p-4 grid grid-cols-[max-content_auto] gap-2">
        <p class="font-bold justify-self-end">
          Typ:
        </p>
        <form class="flex gap-2 flex-wrap">
          <input class="btn btn-xs" type="radio" name="type" aria-label="Alle" :checked="typeFilter === undefined" @click="updateTypeFilter(undefined)">
          <input class="btn btn-xs" type="radio" name="type" aria-label="Frühstück" :checked="typeFilter === 'breakfast'" @click="updateTypeFilter('breakfast')">
          <input class="btn btn-xs" type="radio" name="type" aria-label="Mittagsgericht" :checked="typeFilter === 'lunch'" @click="updateTypeFilter('lunch')">
          <input class="btn btn-xs" type="radio" name="type" aria-label="Abendessen" :checked="typeFilter === 'dinner'" @click="updateTypeFilter('dinner')">
        </form>
        <p class="font-bold justify-self-end">
          Sortieren nach:
        </p>
        <form class="flex gap-2 flex-wrap">
          <input class="btn btn-xs" type="radio" name="sortKey" aria-label="Name" :checked="sortKey === 'name'" @click="sortKey = 'name'">
          <input class="btn btn-xs" type="radio" name="sortKey" aria-label="Zuletzt serviert" :checked="sortKey === 'lastServedAt'" @click="sortKey = 'lastServedAt'">
        </form>
        <p class="font-bold justify-self-end">
          Sortierreihenfolge:
        </p>
        <form class="flex gap-2 flex-wrap">
          <input class="btn btn-xs" type="radio" name="sortOrder" aria-label="Aufsteigend" :checked="sortOrder === 'asc'" @click="sortOrder = 'asc'">
          <input class="btn btn-xs" type="radio" name="sortOrder" aria-label="Absteigend" :checked="sortOrder === 'desc'" @click="sortOrder = 'desc'">
        </form>
      </div>
    </details>
  </div>
</template>
