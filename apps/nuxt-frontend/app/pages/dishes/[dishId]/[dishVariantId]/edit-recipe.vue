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

const editorJSON = ref<string | undefined>(undefined);

function isEditorEmpty(jsonString: string | undefined): boolean {
  if (!jsonString)
    return true;
  try {
    const doc = JSON.parse(jsonString) as { content?: unknown[] };
    const hasText = (node: unknown): boolean => {
      if (!node || typeof node !== 'object')
        return false;
      const n = node as { text?: string; content?: unknown[] };
      if (n.text?.trim())
        return true;
      return n.content?.some(hasText) ?? false;
    };
    return !hasText(doc);
  } catch {
    return true;
  }
}

async function saveRecipe() {
  const recipe = isEditorEmpty(editorJSON.value) ? undefined : editorJSON.value;

  if (recipe) {
    const response = await rpcClient['set-dish-variant-recipe'].$post({
      json: {
        id: params.dishVariantId as string,
        recipe,
      },
    });

    if (response.ok) {
      // eslint-disable-next-line @cspell/spellchecker
      push.success('Rezept wurde erfolgreich gespeichert.');
    } else {
      // eslint-disable-next-line @cspell/spellchecker
      push.error('Rezept konnte nicht gespeichert werden.');
    }
  } else {
    const response = await rpcClient['delete-dish-variant-recipe'].$post({
      json: {
        id: params.dishVariantId as string,
      },
    });

    if (response.ok) {
      // eslint-disable-next-line @cspell/spellchecker
      push.success('Rezept wurde erfolgreich gelöscht.');
    } else {
      // eslint-disable-next-line @cspell/spellchecker
      push.error('Rezept konnte nicht gelöscht werden.');
    }
  }
}
</script>

<template>
  <div class="h-full flex flex-col">
    <PreviousPageLink :to="`/dishes/${params.dishId}/${params.dishVariantId}/recipe`">
      Zurück zum Rezept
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
      class="@container flex flex-col grow gap-4"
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
        <TiptapEditor
          :editor-content="parsedRecipe"
          @change="(json: string) => (editorJSON = json)"
        >
          <template #placeholder>
            Hier eingeben ...
          </template>
        </TiptapEditor>
      </section>
      <section>
        <button class="btn btn-secondary" @click="saveRecipe">
          <Icon name="heroicons:document-text-20-solid" />
          Rezept speichern
        </button>
      </section>
    </main>
  </div>
</template>
