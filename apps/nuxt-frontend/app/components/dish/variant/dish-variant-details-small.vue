<script lang="ts" setup>
import type { DishVariant } from '@nimec/hono-api';

defineProps<{
  dishId: string;
  variant: DishVariant;
}>();

const emit = defineEmits<{
  (event: 'variantAdded'): void;
  (event: 'variantDeleted', variantId: string): void;
  (event: 'userPromptUpdateDialog', variant: DishVariant): void;
}>();

const confirm = useConfirm();

const rpcClient = useRPC();

async function handleVariantDeletion(dishVariant: DishVariant) {
  const accepted = await confirm({

    title: 'Bist du dir sicher?',

    message: `Möchtest du wirklich die Variante <span class="font-bold">${dishVariant.name}</span> löschen?`,

    confirmButtonText: 'Ja, löschen',

    cancelButtonText: 'Abbrechen',
  });

  if (accepted) {
    const response = await rpcClient['delete-dish-variant'].$post({
      json: {
        id: dishVariant.id,
      },
    });

    if (response.ok) {
      push.success('Variante erfolgreich gelöscht');
      emit('variantDeleted', dishVariant.id);
    } else {
      push.error('Fehler beim Löschen der Variante');
    }
  }
}
</script>

<template>
  <div class="card w-full bg-base-100 border-3 border-primary card-sm">
    <div class="card-body">
      <h2 class="card-title">
        <span class="whitespace-nowrap text-ellipsis overflow-hidden">{{ variant.name }}</span>
      </h2>
      <p class="line-clamp-3">
        {{ variant.description }}
      </p>
      <div class="card-actions">
        <NuxtLink
          v-if="!!variant.recipe"
          class="btn btn-sm btn-secondary"
          :to="`/dishes/${dishId}/${variant.id}/recipe`"
        >
          <Icon name="heroicons:eye-20-solid" />
          Rezept ansehen
        </NuxtLink>
        <NuxtLink
          v-else
          class="btn btn-sm btn-secondary"
          :to="`/dishes/${dishId}/${variant.id}/edit-recipe`"
        >
          <Icon name="heroicons:pencil-square-20-solid" />
          Rezept erstellen
        </NuxtLink>

        <CollapsedMenu :id="variant.id">
          <template #menu-content="{ popoverId }">
            <li>
              <button
                class="btn btn-sm btn-secondary"
                :popovertarget="popoverId"
                popovertargetaction="hide"
                @click="() => emit('userPromptUpdateDialog', variant)"
              >
                <Icon name="heroicons:pencil-square-20-solid" />
                Bearbeiten
              </button>
            </li>
            <li>
              <button
                class="btn btn-sm btn-error"
                :popovertarget="popoverId"
                popovertargetaction="hide"
                @click="() => handleVariantDeletion(variant)"
              >
                <Icon name="heroicons:trash-20-solid" />
                Delete
              </button>
            </li>
          </template>
        </CollapsedMenu>
      </div>
    </div>
  </div>
</template>
