/**
 * $api plugin — replaces Angular's CommonHttpService (HttpClient wrapper).
 *
 * A Nuxt plugin runs once per request on the server and once at startup on
 * the client. We create a configured $fetch instance that:
 *   - prefixes every call with the .NET API base URL (runtimeConfig)
 *   - attaches the JWT as a Bearer header (CommonHttpService.setHttpOptions)
 *   - on 401/406 clears the session and redirects to the login screen
 *     (CommonHttpService.redirectToLoginScreen)
 *
 * Usage: const { $api } = useNuxtApp()
 *        await $api('Set/getFoundationalInfos')
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const { token, clearSession } = useAuth()

  const api = $fetch.create({
    baseURL: config.public.apiBase,
    onRequest({ options }) {
      if (token.value) {
        options.headers.set('Authorization', `Bearer ${token.value}`)
      }
      options.headers.set('Accept', 'application/json')
    },
    async onResponseError({ response }) {
      if (response.status === 401 || response.status === 406) {
        clearSession()
        await navigateTo('/user/login')
      }
    },
  })

  return {
    provide: { api },
  }
})
