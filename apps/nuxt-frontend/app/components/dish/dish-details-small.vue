<script lang="ts" setup>
import type { Dish } from '@nimec/hono-api';

const { dish } = defineProps<{
  dish: Dish & { variantAmount: number; hasRecipe: boolean };
}>();
</script>

<template>
  <NuxtLink :to="`/dishes/${dish.id}`" class="card card-sm bg-base-100 border-3 border-primary">
    <div class="card-body">
      <h2 class="card-title text-lg">
        {{ dish.name }}
      </h2>
      <div class="flex flex-wrap gap-2">
        <div v-if="!!dish.lastServedAt" class="badge badge-sm badge-accent badge-soft badge-outline">
          Zuletzt am {{ new Date(dish.lastServedAt).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' }) }}
        </div>
        <div class="badge badge-sm badge-secondary badge-soft badge-outline">
          {{ dish.variantAmount || 0 }} {{ dish.variantAmount === 1 ? 'Variante' : 'Varianten' }}
        </div>
        <div v-if="dish.hasRecipe" class="badge badge-sm badge-soft badge-outline">
          Rezept vorhanden
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
