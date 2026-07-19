/**
 * Guest-only guard: an already logged-in user opening /user/login is sent
 * to their home page (Angular did this in LoginComponent.ngOnInit via
 * MainService.verifyUserRedirection()).
 */
export default defineNuxtRouteMiddleware(() => {
  const { isLoggedIn, homeRoute } = useAuth()

  if (isLoggedIn.value && homeRoute.value !== '/user/login') {
    return navigateTo(homeRoute.value)
  }
})
