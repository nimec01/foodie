<script lang="ts" setup>
import type { Dish } from '@nimec/hono-api';

const { dish } = defineProps<{
  dish: Dish;
}>();
</script>

<template>
  <div class="card bg-primary/80 text-primary-content card-sm">
    <div class="card-body">
      <h2 class="card-title text-lg">
        {{ dish.name }}
      </h2>
      <p>
        {{ dish.description }}
      </p>
      <div class="justify-start card-actions">
        <NuxtLink class="btn btn-neutral" :to="`/dishes/${dish.id}`">
          <Icon name="heroicons:information-circle-20-solid" />
          Details
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
