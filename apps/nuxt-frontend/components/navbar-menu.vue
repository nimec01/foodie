<script lang="ts" setup>
const open = ref(false);
</script>

<template>
  <div>
    <div class="navbar bg-primary text-primary-content">
      <div class="navbar-start">
        <div class="dropdown">
          <button class="btn btn-ghost lg:hidden" @click="open = !open">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </button>
        </div>
        <NuxtLink class="btn btn-ghost text-xl font-bold" to="/">
          Foodie
        </NuxtLink>
      </div>
      <div class="navbar-center hidden lg:flex">
        <ul class="menu menu-horizontal px-1 gap-2">
          <navbar-items />
        </ul>
      </div>
      <div class="navbar-end">
        <!-- Items on the right side of navbar -->
      </div>
    </div>
    <div v-if="open" class="absolute w-full bg-success z-500">
      <ul class="menu w-full p-2 gap-2">
        <navbar-items
          link-class="bg-primary hover:bg-primary/80"
          @click="open = false"
        />
      </ul>
    </div>
  </div>
</template>
