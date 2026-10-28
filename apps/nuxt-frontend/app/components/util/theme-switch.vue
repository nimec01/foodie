<script lang="ts" setup>
import { useStorage } from '@vueuse/core';

type ThemeOption = 'light' | 'dark' | 'system';

const currentTheme = useStorage<ThemeOption>('theme', 'system');

const themeOptions = [
  { value: 'light', label: 'Light', icon: 'heroicons:sun-20-solid' },
  { value: 'dark', label: 'Dark', icon: 'heroicons:moon-20-solid' },
  { value: 'system', label: 'System', icon: 'heroicons:computer-desktop-20-solid' },
] as const;

// Apply the theme to the document
function applyTheme() {
  if (import.meta.client) {
    const htmlElement = document.documentElement;
    if (currentTheme.value === 'system') {
      // Use system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      htmlElement.setAttribute('data-theme', prefersDark ? 'foodie-dark' : 'foodie');
    } else {
      // Use explicit theme
      htmlElement.setAttribute('data-theme', currentTheme.value === 'dark'
        ? 'foodie-dark'
        : 'foodie');
    }
  }
}

// Watch for changes to the theme preference
watchEffect(() => {
  applyTheme();
});

// Listen for system theme changes when in system mode
onMounted(() => {
  if (import.meta.client) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (currentTheme.value === 'system') {
        applyTheme();
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    // Initial apply
    applyTheme();
    // Cleanup on unmount
    onUnmounted(() => {
      mediaQuery.removeEventListener('change', handleChange);
    });
  }
});

function selectTheme(theme: ThemeOption) {
  currentTheme.value = theme;
}

// Get the display information for current theme
const currentThemeDisplay = computed(() => {
  const option = themeOptions.find(opt => opt.value === currentTheme.value);
  return option || themeOptions[2]; // fallback to system
});
</script>

<template>
  <ClientOnly>
    <div class="dropdown dropdown-end">
      <div tabindex="0" role="button" class="btn btn-square btn-primary" aria-label="Select theme">
        <Icon :name="currentThemeDisplay.icon" size="1.5rem" />
      </div>
      <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow text-base-content">
        <li v-for="option in themeOptions" :key="option.value">
          <button
            type="button"
            class="text-base-content"
            :class="{ active: currentTheme === option.value }"
            @click="selectTheme(option.value)"
          >
            <Icon :name="option.icon" size="1.25rem" />
            {{ option.label }}
            <Icon v-if="currentTheme === option.value" name="heroicons:check-20-solid" size="1rem" class="ml-auto" />
          </button>
        </li>
      </ul>
    </div>
  </ClientOnly>
</template>
