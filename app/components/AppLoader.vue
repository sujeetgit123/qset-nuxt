<script setup lang="ts">
// Full-screen loading overlay (Angular LoaderService + PageLoader.gif),
// rebuilt as a CSS spinner.
const { isLoading } = useLoader()
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isLoading"
        class="fixed inset-0 z-40 flex items-center justify-center bg-black/30"
        aria-busy="true"
      >
        <div class="h-12 w-12 animate-spin rounded-full border-4 border-white border-t-themis-orange" />
      </div>
    </Transition>
  </Teleport>
</template>
