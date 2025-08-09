<script lang="ts" setup>
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/vue';

const { options, defaultValue, selectedValue } = defineProps<{
  options: {
    value: string;
    label: string;
  }[];
  selectButtonLabel?: string;
  name?: string;
  defaultValue?: string;
  selectedValue?: string;
}>();

const emit = defineEmits<{
  (e: 'update:selectedValue', value: string | undefined): void;
  (e: 'change', value: string | undefined): void;
}>();

const selectedOptionValue = ref(selectedValue ?? defaultValue ?? options[0]?.value);

const selectedOptionLabel = computed(() => {
  const selectedOption = options.find(
    option => option.value === selectedOptionValue.value,
  );
  return selectedOption?.label;
});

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
  <Listbox v-slot="{ open }" v-model="selectedOptionValue" :name="name">
    <div class="w-full relative">
      <ListboxButton class="input cursor-pointer w-full justify-between">
        <span>{{
          selectedOptionLabel ?? selectButtonLabel ?? 'Select an option'
        }}</span>
        <Icon v-show="!open" name="heroicons:chevron-down-20-solid" />
        <Icon v-show="open" name="heroicons:chevron-up-20-solid" />
      </ListboxButton>
      <ListboxOptions
        class="z-10 menu border bg-base-100 border-base-content/20 shadow-xl rounded-lg w-full max-h-54 overflow-y-auto flex-nowrap absolute top-[calc(100%+0.5rem)]"
      >
        <ListboxOption
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          class="line-clamp-1"
        >
          <span class="whitespace-nowrap text-ellipsis overflow-hidden line-clamp-1">{{ option.label }}</span>
        </ListboxOption>
      </ListboxOptions>
    </div>
  </Listbox>
</template>
