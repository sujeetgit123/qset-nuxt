/**
 * Nitro server route — a Nuxt concept with no Angular equivalent: the same
 * project can serve backend endpoints. GET /api/health checks whether the
 * .NET QSet API is reachable from the Nuxt server.
 */
export default defineEventHandler(async () => {
  const { public: { apiBase } } = useRuntimeConfig()

  let backend = 'unreachable'
  try {
    // Any response (even 404) proves the host is up.
    await $fetch.raw(apiBase, { ignoreResponseError: true, timeout: 3000 })
    backend = 'reachable'
  }
  catch {
    // keep 'unreachable'
  }

  return {
    status: 'ok',
    apiBase,
    backend,
  }
})
