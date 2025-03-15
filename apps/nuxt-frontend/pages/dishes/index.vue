<script lang="ts"></script>

<template>
  <main class="@container flex flex-col max-h-full">
    <h1 class="text-3xl font-bold">Gerichte</h1>
    <div class="mt-4 flex flex-col gap-2">
      <label class="input w-full">
        <svg
          class="h-[1em] opacity-50"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <g
            stroke-linejoin="round"
            stroke-linecap="round"
            stroke-width="2.5"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </g>
        </svg>
        <input type="search" class="grow" placeholder="Gericht suchen" />
      </label>
      <div class="flex @max-lg:flex-col gap-1">
        <form class="filter">
          <input class="btn btn-sm btn-square" type="reset" value="×" />
          <input
            class="btn btn-sm"
            type="radio"
            name="dishType"
            aria-label="Frühstücksgericht"
          />
          <input
            class="btn btn-sm"
            type="radio"
            name="dishType"
            aria-label="Mittagsgericht"
          />
          <input
            class="btn btn-sm"
            type="radio"
            name="dishType"
            aria-label="Abendgericht"
          />
        </form>
        <div class="grow"></div>
        <NuxtLink class="btn btn-sm btn-secondary" to="/dishes/create"
          >Gericht erstellen</NuxtLink
        >
      </div>
    </div>
    <div
      class="mt-4 grid grid-cols-3 @max-lg:grid-cols-1 gap-4 grow overflow-auto"
    >
      <dish-card-small />
      <dish-card-small />
      <dish-card-small />
      <dish-card-small />
      <dish-card-small />
      <dish-card-small />
    </div>
  </main>
</template>
