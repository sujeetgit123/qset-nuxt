<script setup lang="ts">
// Default layout — used by public pages (login). Angular equivalent:
// the user-header + core-footer wrapping in the user module.
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <main class="flex flex-1 flex-col">
      <!-- <slot /> is where the page renders (Angular's <router-outlet>) -->
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
