<script lang="ts" setup>
const appConfig = useAppConfig();
</script>

<template>
  <footer class="footer sm:footer-horizontal bg-base-300 text-base-content items-center p-4">
    <aside class="grid-flow-col items-center">
      <p>
        Version {{ appConfig.nuxt.version }}
      </p>
    </aside>
    <nav class="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
      <NuxtLink to="https://github.com/nimec01/foodie" target="_blank">
        <Icon name="tabler:brand-github" size="1.25rem" class="block!" />
      </NuxtLink>
    </nav>
  </footer>
</template>
