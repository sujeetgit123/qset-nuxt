<script setup lang="ts">
import type { NuxtError } from '#app'

// error.vue replaces the Angular PageNotFoundComponent + wildcard route.
// Nuxt renders it automatically for any unhandled error (404 included).
const props = defineProps<{ error: NuxtError }>()

const handleClearError = () => clearError({ redirect: '/' })

useHead({ title: `${props.error.statusCode} — Error` })
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 px-4 text-center">
    <p class="text-7xl font-extrabold text-themis-blue">{{ error.statusCode }}</p>
    <h1 class="text-2xl font-bold">
      {{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
    </h1>
    <p class="max-w-md text-gray-600">{{ error.statusMessage || error.message }}</p>
    <button class="btn-orange" @click="handleClearError">Back to home</button>
  </div>
</template>
