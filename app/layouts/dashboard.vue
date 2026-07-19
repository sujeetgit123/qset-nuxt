<script setup lang="ts">
// Dashboard layout — replaces the repeated
// <app-dashboard-header> + <app-side-bar> + <app-core-footer> blocks that
// every Angular dashboard page duplicated in its template. In Nuxt a page
// opts in with definePageMeta({ layout: 'dashboard' }).
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <DashboardHeader />

    <div class="flex flex-1">
      <SideBar />

      <main class="min-w-0 flex-1 px-4 py-6 md:px-8">
        <slot />
      </main>
    </div>

    <AppFooter />
  </div>
</template>
