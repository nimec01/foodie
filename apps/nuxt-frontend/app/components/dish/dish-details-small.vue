<script lang="ts" setup>
import type { Dish } from '@nimec/hono-api';

const { dish } = defineProps<{
  dish: Dish & { variantAmount: number };
}>();
</script>

<template>
  <NuxtLink :to="`/dishes/${dish.id}`" class="card card-sm bg-base-100 border-3 border-primary">
    <div class="card-body">
      <h2 class="card-title text-lg">
        {{ dish.name }}
      </h2>
      <div>
        <div class="badge badge-sm badge-secondary badge-soft badge-outline">
          {{ dish.variantAmount || 0 }} {{ dish.variantAmount === 1 ? 'Variante' : 'Varianten' }}
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
