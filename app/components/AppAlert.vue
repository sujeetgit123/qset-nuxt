<script setup lang="ts">
// Global toast, driven by the useAlert() composable (Angular AlertService).
// Demonstrates <Teleport> (render outside the component tree) and
// <Transition> (enter/leave animations).
const { message, clear } = useAlert()
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-y-3 opacity-0"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="translate-y-3 opacity-0"
    >
      <div
        v-if="message"
        class="fixed bottom-6 left-1/2 z-50 flex max-w-md -translate-x-1/2 items-center gap-3 rounded-lg bg-themis-blue px-4 py-3 text-sm text-white shadow-lg"
        role="alert"
      >
        <span>{{ message }}</span>
        <button class="font-bold text-white/70 hover:text-white" aria-label="Dismiss" @click="clear">
          ✕
        </button>
      </div>
    </Transition>
  </Teleport>
</template>
