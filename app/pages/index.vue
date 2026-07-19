<script setup lang="ts">
// Root route. The Angular app redirected '' -> login / dashboard by role.
// Here an inline (anonymous) route middleware does the same before render.
definePageMeta({
  middleware: [
    () => {
      const { isLoggedIn, homeRoute } = useAuth()
      return navigateTo(isLoggedIn.value ? homeRoute.value : '/user/login', {
        replace: true,
      })
    },
  ],
})
</script>

<template>
  <!-- never rendered; the middleware always redirects -->
  <div />
</template>
