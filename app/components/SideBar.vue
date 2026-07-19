<script setup lang="ts">
// SideBarComponent equivalent. Instead of passing a `title` prop and
// toggling classes manually like the Angular version, we derive the active
// item from the current route (useRoute is reactive).
const route = useRoute()

const items = [
  { label: 'Dashboard', to: '/dashboard', icon: '📊', migrated: false },
  { label: 'Course Definition', to: '/course', icon: '📚', migrated: false },
  { label: 'Question Sets', to: '/set/questions', icon: '📝', migrated: true },
  { label: 'Learners Profile', to: '/student', icon: '👤', migrated: false },
]

const isActive = (to: string) => route.path.startsWith(to)
const { display } = useAlert()

const onNotMigrated = (label: string) =>
  display(`"${label}" was not part of this learning migration.`)
</script>

<template>
  <aside class="hidden w-56 shrink-0 bg-themis-blue text-white md:block">
    <nav class="flex flex-col py-4">
      <template v-for="item in items" :key="item.to">
        <!-- NuxtLink = Angular routerLink; active state derived from useRoute -->
        <NuxtLink
          v-if="item.migrated"
          :to="item.to"
          class="flex items-center gap-3 px-5 py-3 text-sm font-semibold transition-colors hover:bg-themis-blue-light"
          :class="{ 'border-l-4 border-themis-orange bg-themis-blue-light': isActive(item.to) }"
        >
          <span aria-hidden="true">{{ item.icon }}</span>
          {{ item.label }}
        </NuxtLink>
        <button
          v-else
          class="flex items-center gap-3 px-5 py-3 text-left text-sm font-semibold text-white/50 transition-colors hover:bg-themis-blue-light"
          @click="onNotMigrated(item.label)"
        >
          <span aria-hidden="true">{{ item.icon }}</span>
          {{ item.label }}
        </button>
      </template>
    </nav>
  </aside>
</template>
