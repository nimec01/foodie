<template>
  <main class="@container p-4 flex flex-col max-h-full">
    <Head>
      <Title>Foodie</Title>
    </Head>
    <div class="flex gap-4 mx-auto">
      <NuxtLink to="/calendar" class="btn btn-secondary">
        Zum Kalender
      </NuxtLink>
      <NuxtLink to="/dishes" class="btn btn-accent">
        Zu den Gerichten
      </NuxtLink>
    </div>
  </main>
</template>
