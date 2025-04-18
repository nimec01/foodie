<script lang="ts" setup>
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/vue';

const { options, defaultValue } = defineProps<{
  options: {
    value: string;
    label: string;
  }[];
  selectButtonLabel?: string;
  name?: string;
  defaultValue?: string;
}>();

const selectedOptionValue = ref(defaultValue ?? options[0].value);

const selectedOptionLabel = computed(() => {
  const selectedOption = options.find(
    (option) => option.value === selectedOptionValue.value
  );
  return selectedOption?.label;
});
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
        >
          <span>{{ option.label }}</span>
        </ListboxOption>
      </ListboxOptions>
    </div>
  </Listbox>
</template>
