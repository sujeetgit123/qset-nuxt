import type { UserInfo } from '~/types/api'

/**
 * Auth session composable — replaces Angular's MainService + the
 * localStorage handling in CommonHttpService.
 *
 * We use useCookie() instead of localStorage so the session is readable
 * during SSR (localStorage does not exist on the server). useCookie refs
 * with the same name are synced across the app by Nuxt.
 */
export const useAuth = () => {
  const token = useCookie<string | null>('qset_token', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 7,
  })

  // Objects are JSON-(de)serialized by useCookie automatically.
  const user = useCookie<UserInfo | null>('qset_user', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 7,
  })

  const isLoggedIn = computed(() => !!token.value)

  // MainService.getName()
  const fullName = computed(() =>
    user.value ? `${user.value.first_name} ${user.value.last_name}` : '',
  )

  const setSession = (newToken: string, newUser: UserInfo) => {
    token.value = newToken
    user.value = newUser
  }

  // MainService.deleteLocalConfig()
  const clearSession = () => {
    token.value = null
    user.value = null
  }

  // MainService.verifyUserRedirection() — role 1 = admin, 2 = learner.
  // Only the admin question-set slice was migrated in this learning project.
  const homeRoute = computed(() =>
    user.value?.role_type === 1 ? '/set/questions' : '/user/login',
  )

  return { token, user, isLoggedIn, fullName, homeRoute, setSession, clearSession }
}
