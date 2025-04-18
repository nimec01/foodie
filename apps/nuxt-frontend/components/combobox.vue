<script lang="ts" setup>
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from '@headlessui/vue';

const { options, defaultValue } = defineProps<{
  options: {
    value: string;
    label: string;
  }[];
  selectButtonLabel?: string;
  name?: string;
  defaultValue?: string;
  emptyLabel?: string;
}>();

const selectedOptionValue = ref(defaultValue);

const selectedOptionLabel = computed(() => {
  const selectedOption = options.find(
    (option) => option.value === selectedOptionValue.value
  );
  return selectedOption?.label;
});

const query = ref('');

const filteredOptions = computed(() =>
  options.filter((option) =>
    option.label.toLowerCase().includes(query.value.toLowerCase())
  )
);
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
        >
          <span>{{ option.label }}</span>
        </ComboboxOption>
      </ComboboxOptions>
    </div>
  </Combobox>
</template>
