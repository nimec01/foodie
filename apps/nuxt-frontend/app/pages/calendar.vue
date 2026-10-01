<script lang="ts" setup>
import type { CalendarOptions } from '@fullcalendar/vue3';
import FullCalendar from '@fullcalendar/vue3';
import dayGridPlugin from '@fullcalendar/vue3/daygrid';
import listPlugin from '@fullcalendar/vue3/list';
import deLocale from '@fullcalendar/vue3/locales/de';
import themePlugin from '@fullcalendar/vue3/themes/classic';
import {
  addDays,
  closestTo,
  endOfMonth,
  endOfWeek,
  isFuture,
  startOfMonth,
  startOfWeek,
  subDays,
} from 'date-fns';
import { parseResponse } from 'hono/client';
import { useModal } from 'vue-final-modal';
import AddServeEventModal from '~/components/add-serve-event-modal.vue';
import {
  dateObjectToDateString,
  formatDate,
  optionalAddDays,
} from '~/lib/utility';
import '@fullcalendar/vue3/skeleton.css';
import '@fullcalendar/vue3/themes/classic/palette.css';
import '@fullcalendar/vue3/themes/classic/theme.css';

const rpcClient = useRPC();

const currentMonth = ref(new Date());

const calendarReference = useTemplateRef('fullCalendar');

const { data: dishes } = useLazyAsyncData(
  async () => {
    const response = await parseResponse(rpcClient.dish.$get({
      query: {
        includeVariants: true,
        includeLastServedDate: true,
      },
    }));

    return response;
  },
  {
    server: false,
  },
);

const { data: serveEvents, status: serveEventStatus, refresh: refreshEvents } = useLazyAsyncData(
  async () => {
    const response = await parseResponse(rpcClient['serve-event'].$get({
      query: {
        includeDish: true,
        includeDishVariant: true,
        after: dateObjectToDateString(
          subDays(startOfWeek(startOfMonth(currentMonth.value), { weekStartsOn: 1 }), 1),
        ),
        before: dateObjectToDateString(
          addDays(endOfWeek(endOfMonth(currentMonth.value), { weekStartsOn: 1 }), 1),
        ),
        pageSize: 100, // This is the maximum page size, so we hope to get all serve events of the month in one request
      },
    }));

    return response.data;
  },
  {
    watch: [currentMonth],
    server: false,
  },
);

async function handleAddDishVariantCreation({
  date,
  dishVariantId,
}: {
  date: string;
  dishVariantId: string;
}) {
  const response = await rpcClient['serve-event'].$post({
    json: {
      dishVariantId,
      servedAt: date,
    },
  });

  if (response.ok) {
    push.success('Gerichtshistorie erfolgreich erstellt');
    await refreshEvents();
  } else {
    push.error('Fehler beim Erstellen der Gerichtshistorie');
  }
}

const { open: openAddServeEventModal, patchOptions: patchAddServeEventModal }
  = useModal({
    component: AddServeEventModal,
    attrs: {
      dishes: dishes.value ?? [],
      defaultDate: dateObjectToDateString(
        optionalAddDays(
          closestTo(
            new Date(),
            (serveEvents.value ?? []).map(
              serveEvent => new Date(serveEvent.servedAt),
            ),
          ),
          1,
        ) ?? new Date(),
      ),
      onSubmitted: handleAddDishVariantCreation,
    },
  });

watch([dishes, serveEvents], ([updatedDishes, updatedServeEvents]) => {
  patchAddServeEventModal({
    attrs: {
      dishes: updatedDishes ?? [],
      defaultDate: dateObjectToDateString(
        optionalAddDays(
          closestTo(
            new Date(),
            (updatedServeEvents ?? []).map(
              serveEvent => new Date(serveEvent.servedAt),
            ),
          ),
          1,
        ) ?? new Date(),
      ),
      onSubmitted: handleAddDishVariantCreation,
    },
  });

  calendarReference.value?.getApi().removeAllEvents();
  calendarReference.value?.getApi().setOption(
    'events',
    (updatedServeEvents ?? []).map(serveEvent => ({
      title: `${serveEvent.dish!.name} - ${serveEvent.variantName}`,
      date: serveEvent.servedAt,
      extendedProps: {
        serveEvent,
      },
      ...(isFuture(serveEvent.servedAt)
        ? {
            color: 'var(--color-base-300)',
            contrastColor: 'var(--color-base-content)',
          }
        : {}),
    })),
  );
});

const confirm = useConfirm();

const calendarOptions: CalendarOptions = {
  locale: deLocale,
  plugins: [dayGridPlugin, listPlugin, themePlugin],
  initialView: 'dayGridMonth',
  firstDay: 1,
  fixedWeekCount: false,
  headerToolbar: false,
  events: serveEvents.value?.map(serveEvent => ({
    title: `${serveEvent.dish!.name} - ${serveEvent.variantName}`,
    date: serveEvent.servedAt,
    extendedProps: {
      serveEvent,
    },
    ...(isFuture(serveEvent.servedAt)
      ? {
          color: 'var(--color-base-300)',
          contrastColor: 'var(--color-base-content)',
        }
      : {}),
  })),
  eventClass: 'cursor-pointer',
  eventColor: 'var(--color-secondary)',
  eventContrastColor: 'var(--color-secondary-content)',
  eventClick: async (event) => {
    const accepted = await confirm({
      title: 'Gerichtshistorie löschen?',
      message: `Möchten Sie die Servierung <span class="font-bold">${event.event.title}</span> am <span class="font-bold">${formatDate(event.event.start, 'de-DE')}</span> wirklich löschen?`,
      confirmButtonText: 'Ja, löschen.',
      cancelButtonText: 'Abbrechen',
    });

    if (accepted) {
      const response = await rpcClient['serve-event'][':id'].$delete({
        param: {
          id: event.event.extendedProps.serveEvent.id,
        },
      });

      if (response.ok) {
        push.success('Gerichtshistorie erfolgreich gelöscht');
        await refreshEvents();
        event.event.remove();
      } else {
        push.error('Fehler beim Löschen der Gerichtshistorie');
      }
    }
  },
};

function handlePreviousMonth() {
  calendarReference.value?.getApi().prev();
  currentMonth.value = calendarReference.value!.getApi().getDate();
}

function handleToday() {
  calendarReference.value?.getApi().today();
  currentMonth.value = calendarReference.value!.getApi().getDate();
}

function handleNextMonth() {
  calendarReference.value?.getApi().next();
  currentMonth.value = calendarReference.value!.getApi().getDate();
}

onMounted(() => {
  if (window.innerWidth < 1024) {
    calendarReference.value?.getApi().changeView('listMonth');
  } else {
    calendarReference.value?.getApi().changeView('dayGridMonth');
  }
});
</script>

<template>
  <main class="container mx-auto p-6 flex flex-col gap-2 @container">
    <Head>
      <Title>Foodie - Kalender</Title>
    </Head>
    <div
      class="@min-md:grid @max-md:flex flex-col grid-cols-3 gap-2 items-center"
    >
      <h1 class="text-2xl font-bold">
        {{
          currentMonth.toLocaleDateString('de-DE', {
            month: 'long',
            year: 'numeric',
          })
        }}
      </h1>
      <div class="join mx-auto w-full @min-md:w-fit">
        <button class="btn btn-sm join-item" @click="handlePreviousMonth">
          <Icon name="heroicons:chevron-left-20-solid" />
        </button>
        <button class="btn btn-sm join-item grow" @click="handleToday">
          Heute
        </button>
        <button class="btn btn-sm join-item" @click="handleNextMonth">
          <Icon name="heroicons:chevron-right-20-solid" />
        </button>
      </div>
      <button
        class="btn btn-sm btn-accent w-full @min-md:w-fit @min-md:ml-auto"
        @click="openAddServeEventModal"
      >
        <Icon name="heroicons:calendar-20-solid" />
        Gericht servieren
      </button>
    </div>

    <div class="grow">
      <Delayed v-if="serveEventStatus === 'pending'" :delay="200">
        <p
          class="col-span-full px-8 py-16 text-center text-2xl font-bold italic"
        >
          Gerichtshistorien werden geladen
          <span class="loading loading-dots loading-md" />
        </p>
      </Delayed>
      <FullCalendar
        ref="fullCalendar"
        class="@min-md:max-h-164 h-full bg-base-100"
        :options="calendarOptions"
      />
    </div>
  </main>
</template>
