/**
 * Route middleware — the Nuxt equivalent of Angular's canActivate guards
 * (guards/ folder). Applied per page via definePageMeta({ middleware: 'auth' }).
 * Runs on the server for the first render, then on the client for SPA navigation.
 */
export default defineNuxtRouteMiddleware(() => {
  const { isLoggedIn } = useAuth()

  if (!isLoggedIn.value) {
    return navigateTo('/user/login')
  }
})
