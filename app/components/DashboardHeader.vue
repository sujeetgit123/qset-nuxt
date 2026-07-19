<script setup lang="ts">
// DashboardHeaderComponent equivalent. Title comes from the page via
// useState (set in each page), user info from the auth composable.
const { fullName, clearSession } = useAuth()

// Pages set this shared state; falls back to a default.
const pageTitle = useState('dashboard-title', () => 'Dashboard')

const logout = async () => {
  clearSession()
  await navigateTo('/user/login')
}
</script>

<template>
  <header class="flex items-center justify-between bg-themis-blue px-4 py-3 text-white md:px-8">
    <div class="flex items-center gap-3">
      <NuxtLink to="/" class="text-lg font-extrabold tracking-wide">
        Themis<span class="text-themis-orange">QSet</span>
      </NuxtLink>
      <span class="hidden text-sm text-white/60 sm:inline">|</span>
      <h1 class="hidden text-sm font-medium text-white/90 sm:block">{{ pageTitle }}</h1>
    </div>

    <div class="flex items-center gap-4">
      <span class="text-sm text-white/90">{{ fullName }}</span>
      <button class="btn-white !px-3 !py-1.5" @click="logout">Logout</button>
    </div>
  </header>
</template>
