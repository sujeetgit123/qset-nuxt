<script setup lang="ts">
// app.vue is the root component (Angular's AppComponent + index.html shell).
// <NuxtLayout> renders app/layouts/*, <NuxtPage> renders the matched page
// (Angular's <router-outlet>).
useHead({
  htmlAttrs: { lang: 'en' },
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <!-- Built-in top progress bar on route changes -->
    <NuxtLoadingIndicator color="#f26722" />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <!-- Global toast + full-screen loader (Angular's AlertService / LoaderService) -->
    <AppAlert />
    <AppLoader />
  </div>
</template>
