<script lang="ts" setup>
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from '@headlessui/vue';

const { options, defaultValue, selectedValue } = defineProps<{
  options: {
    value: string;
    label: string;
  }[];
  selectButtonLabel?: string;
  name?: string;
  defaultValue?: string;
  emptyLabel?: string;
  selectedValue?: string;
}>();

const emit = defineEmits<{
  (e: 'update:selectedValue', value: string | undefined): void;
  (e: 'change', value: string | undefined): void;
}>();

const selectedOptionValue = ref(selectedValue ?? defaultValue);

const selectedOptionLabel = computed(() => {
  const selectedOption = options.find(
    option => option.value === selectedOptionValue.value,
  );
  return selectedOption?.label;
});

const query = ref('');

const filteredOptions = computed(() =>
  options.filter(option =>
    option.label.toLowerCase().includes(query.value.toLowerCase()),
  ),
);

watch(selectedOptionValue, (newValue) => {
  emit('update:selectedValue', newValue);
  emit('change', newValue);
});

watch(() => selectedValue, (newValue) => {
  if (newValue) {
    selectedOptionValue.value = newValue;
  }
}, { immediate: true });
</script>

<template>
  <Combobox v-slot="{ open }" v-model="selectedOptionValue" :name="name">
    <div class="w-full relative">
      <div class="input w-full">
        <ComboboxInput
          :display-value="() => selectedOptionLabel ?? ''"
          @change="query = $event.target.value"
          @click="
            $event.target.setSelectionRange(0, $event.target.value.length)
          "
        />
        <ComboboxButton class="flex items-center">
          <Icon v-show="!open" name="heroicons:chevron-down-20-solid" />
          <Icon v-show="open" name="heroicons:chevron-up-20-solid" />
        </ComboboxButton>
      </div>
      <ComboboxOptions
        class="z-10 menu border bg-base-100 border-base-content/20 shadow-xl rounded-lg w-full max-h-54 overflow-y-auto flex-nowrap absolute top-[calc(100%+0.5rem)]"
      >
        <span v-if="filteredOptions.length === 0" class="italic">{{
          emptyLabel ?? 'No results found'
        }}</span>
        <ComboboxOption
          v-for="option in filteredOptions"
          :key="option.value"
          :value="option.value"
          class="line-clamp-1"
        >
          <span class="whitespace-nowrap text-ellipsis overflow-hidden line-clamp-1">{{ option.label }}</span>
        </ComboboxOption>
      </ComboboxOptions>
    </div>
  </Combobox>
</template>
