<script lang="ts" setup>
const open = ref(false);
</script>

<template>
  <div>
    <div class="navbar bg-primary text-primary-content">
      <div class="navbar-start">
        <div class="dropdown">
          <button class="btn btn-square btn-primary swap swap-rotate lg:hidden" @click="open = !open">
            <input type="checkbox" :checked="open">
            <Icon name="heroicons:bars-3-20-solid" size="1.5rem" class="swap-off" />
            <Icon name="heroicons:x-mark-20-solid" size="1.5rem" class="swap-on" />
          </button>
        </div>
        <NuxtLink class="btn btn-primary text-xl font-bold" to="/">
          <NuxtImg src="/icon-512.png" class="h-8 brightness-0" alt="logo" />
          Foodie
        </NuxtLink>
      </div>
      <div class="navbar-center hidden lg:flex">
        <ul class="menu menu-horizontal px-1 gap-2">
          <navbar-items inactive-class="bg-primary text-primary-content hover:bg-neutral hover:text-neutral-content" active-class="bg-neutral text-neutral-content" />
        </ul>
      </div>
      <div class="navbar-end">
        <label class="swap swap-rotate px-2">
          <input type="checkbox" class="theme-controller" value="foodie-dark">

          <Icon name="heroicons:sun-20-solid" size="1.5rem" class="swap-off" />
          <Icon name="heroicons:moon-20-solid" size="1.5rem" class="swap-on" />
        </label>
      </div>
    </div>
    <div v-if="open" class="absolute w-full bg-primary z-500">
      <ul class="menu w-full p-2 gap-2">
        <navbar-items
          link-class="bg-neutral text-neutral-content"
          @click="open = false"
        />
      </ul>
    </div>
  </div>
</template>
