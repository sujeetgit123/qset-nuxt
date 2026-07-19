<script setup lang="ts">
// Generic modal — replaces Angular Material's MatDialog usage
// (SelectQuestionComponent was opened via dialog.open()).
// Demonstrates props, emits, named slots, Teleport and Transition.
defineProps<{
  open: boolean
  title?: string
}>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        @click.self="emit('close')"
      >
        <div class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl" role="dialog" aria-modal="true">
          <div class="mb-4 flex items-center justify-between">
            <!-- named slot with fallback content -->
            <slot name="title">
              <h2 class="text-lg font-bold">{{ title }}</h2>
            </slot>
            <button class="text-gray-400 hover:text-gray-700" aria-label="Close" @click="emit('close')">✕</button>
          </div>

          <!-- default slot: modal body -->
          <slot />

          <div v-if="$slots.footer" class="mt-6 flex justify-end gap-2">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
