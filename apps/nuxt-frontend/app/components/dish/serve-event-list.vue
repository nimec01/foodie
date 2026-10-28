<script lang="ts" setup>
import { parseResponse } from 'hono/client';
import { formatDate } from '~/lib/utility';

interface SimplifiedServeEvent {
  date: Date;
  variantName: string;
  id: string;
}

const { dishId, disableDeletion } = defineProps<{
  dishId: string;
  disableDeletion?: boolean;
}>();

const emit = defineEmits<{
  (event: 'eventDeleted', deleted: string): void;
}>();

const serveHistory = ref<SimplifiedServeEvent[]>([]);

const serveHistoryMeta = ref<{
  totalPages: number;
  currentPage: number;
  pageSize: number;
} | undefined>();

const rpcClient = useRPC();

const confirm = useConfirm();

onMounted(() => {
  fetchHistory(1, true);
});

watch(() => dishId, () => {
  fetchHistory(1, true);
});

async function fetchHistory(page: number, clearBefore: boolean = false) {
  if (clearBefore) {
    serveHistory.value = [];
  }

  const { data: events, meta } = await parseResponse(rpcClient['serve-event'].$get({
    query: {
      dishId,
      page: page.toString(),
    },
  }));

  serveHistoryMeta.value = meta;

  serveHistory.value = [
    ...serveHistory.value,
    ...events.map(event => ({
      date: new Date(event.servedAt),
      variantName: event.variantName,
      id: event.id,
    })),
  ];
}

async function handleServeEventDeletion(serveEvent: SimplifiedServeEvent) {
  if (disableDeletion) {
    return;
  }
  const accepted = await confirm({
    title: 'Bist du dir sicher?',
    message: `Möchtest du wirklich die Servierung von <span class="font-bold">${serveEvent.variantName}</span> am <span class="font-bold">${formatDate(serveEvent.date, 'de-DE')}</span> löschen?`,
    confirmButtonText: 'Ja, löschen',
    cancelButtonText: 'Abbrechen',
  });

  if (accepted) {
    const response = await rpcClient['serve-event'][':id'].$delete({
      param: {
        id: serveEvent.id,
      },
    });

    if (response.ok) {
      push.success('Gerichtshistorie erfolgreich gelöscht');
      emit('eventDeleted', serveEvent.id);
    } else {
      push.error('Fehler beim Löschen der Gerichtshistorie');
    }
  }
}
</script>

<template>
  <div class="p-4 pr-0 bg-base-100 mt-2 rounded-2xl h-80 overflow-auto flex flex-col gap-1 justify-around border border-control" style="scrollbar-gutter: stable;">
    <p
      v-if="(serveHistory || []).length === 0"
      class="text-center italic"
    >
      Keine Varianten bisher serviert
    </p>
    <div
      v-for="serveEvent in serveHistory.toSorted(
        (a, b) => b.date.getTime() - a.date.getTime(),
      )" :key="serveEvent.id" class="flex gap-2 w-full hover:bg-base-300 rounded-xl p-2"
    >
      <div class="w-9 h-9">
        <Icon name="heroicons:calendar-days-20-solid" size="2.25rem" />
      </div>
      <div class="grow overflow-hidden">
        <p class="text-sm font-bold whitespace-nowrap overflow-hidden text-ellipsis">
          {{ formatDate(serveEvent.date, 'de-DE') }}
        </p>
        <p class="text-xs whitespace-nowrap overflow-hidden text-ellipsis">
          {{ serveEvent.variantName }}
        </p>
      </div>
      <button v-if="!disableDeletion" class="btn btn-soft btn-square btn-error w-9 h-9" @click="() => handleServeEventDeletion(serveEvent)">
        <Icon name="heroicons:trash-20-solid" />
      </button>
    </div>
    <button
      v-if="serveHistoryMeta && serveHistoryMeta.currentPage < serveHistoryMeta.totalPages"
      class="btn"
      @click="() => fetchHistory(serveHistoryMeta!.currentPage + 1)"
    >
      Weitere laden
    </button>
  </div>
</template>
