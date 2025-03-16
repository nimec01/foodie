<script lang="ts" setup>
import type { Dish } from '@nimec/hono-api';

const { dish } = defineProps<{
  dish: Dish;
}>();
</script>

<template>
  <div class="card bg-primary text-primary-content card-sm">
    <div class="card-body">
      <h2 class="card-title text-lg">{{ dish.name }}</h2>
      <p>
        {{ dish.description }}
      </p>
      <div class="justify-start card-actions">
        <NuxtLink class="btn btn-accent" :to="'/dishes/' + dish.id"
          >Details</NuxtLink
        >
        <!-- TODO: Implement delete button -->
        <button type="button" class="btn btn-ghost" disabled>Löschen</button>
      </div>
    </div>
  </div>
</template>
