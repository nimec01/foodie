<script lang="ts" setup>
import type { Dish, DishVariant, ServeEvent } from '@nimec/hono-api';
import type { EditorState } from 'lexical';
import { $getRoot } from 'lexical';

const rpcClient = useRPC();

const { params } = useRoute();

const { data: dish, status } = useLazyAsyncData(
  'dishDetails',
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

const editorState = ref<EditorState | undefined>(undefined);

async function saveRecipe() {
  const isEditorEmpty
    = editorState.value?.read(() => {
      const root = $getRoot();
      if (root.getChildrenSize() === 0) {
        return true;
      }
      const text = root.getTextContent().trim();
      return text.length === 0;
    }) ?? true;

  const recipe = isEditorEmpty
    ? undefined
    : JSON.stringify(editorState.value!.toJSON());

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
      await refreshNuxtData(['dishDetails']);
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
      await refreshNuxtData(['dishDetails']);
    } else {
      // eslint-disable-next-line @cspell/spellchecker
      push.error('Rezept konnte nicht gelöscht werden.');
    }
  }
}
</script>

<template>
  <div class="h-full flex flex-col">
    <PreviousPageLink :to="`/dishes/${params.dishId}/${params.dishVariantId}/recipe`" classes="text-gray-500">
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
        <LexicalEditor
          :editor-state="parsedRecipe"
          @change="(state) => (editorState = state)"
        >
          <template #placeholder>
            Hier eingeben ...
          </template>
        </LexicalEditor>
      </section>
      <section>
        <button class="btn btn-primary" @click="saveRecipe">
          Rezept speichern
        </button>
      </section>
    </main>
  </div>
</template>
