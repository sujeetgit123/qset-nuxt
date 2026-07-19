<script setup lang="ts">
import type { HTTPRes } from '~/types/api'

/**
 * Question detail — a *dynamic route*: app/pages/set/questions/[id].vue
 * matches /set/questions/42 and exposes the value via route.params.id
 * (Angular used queryParams + ActivatedRoute for its edit screen).
 */
definePageMeta({
  layout: 'dashboard',
  middleware: 'auth',
})

const route = useRoute()
const { $api } = useNuxtApp()
const { user } = useAuth()

const questionId = computed(() => Number(route.params.id))

// GET /api/Set/getSetQuestion/{idUser}/{idSetQuestion}
// The key includes the id so each question gets its own cache entry.
const { data, pending, error } = await useAsyncData(
  `set-question-${questionId.value}`,
  () => $api<HTTPRes<any>>(`Set/getSetQuestion/${user.value?.id}/${questionId.value}`),
  {
    transform: (response) => (response.success ? response.data : null),
    default: () => null,
    lazy: true, // render immediately, show `pending` state while fetching
  },
)

const question = computed(() => data.value?.SetQuestion ?? null)
const options = computed(() => data.value?.options ?? [])

// dynamic <title> per question
useHead({ title: () => `Question #${questionId.value}` })
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-4">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold">Question #{{ questionId }}</h2>
      <!-- NuxtLink back to the list (client-side navigation, no full reload) -->
      <NuxtLink to="/set/questions" class="btn-white">← Back to list</NuxtLink>
    </div>

    <div v-if="pending" class="py-10 text-center text-gray-500">Loading question…</div>

    <div v-else-if="error || !question" class="rounded-lg border border-red-200 bg-red-50 p-6 text-red-700">
      Could not load question #{{ questionId }}.
    </div>

    <template v-else>
      <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <p class="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
          {{ questionTypeLabel(question.set_question_type) }}
        </p>
        <!-- question text is stored as HTML by the rich-text editor -->
        <div class="prose max-w-none text-gray-900" v-html="question.set_question" />
      </div>

      <div v-if="options.length" class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h3 class="mb-3 text-lg font-semibold">Answer choices</h3>
        <ul class="flex flex-col gap-2">
          <li
            v-for="(option, index) in options"
            :key="index"
            class="flex items-start gap-3 rounded-md border px-3 py-2"
            :class="option.is_correct ? 'border-green-300 bg-green-50' : 'border-gray-200'"
          >
            <span class="font-bold text-gray-500">{{ String.fromCharCode(65 + index) }}.</span>
            <span v-html="option.answer_choice ?? option.answer ?? ''" />
            <span v-if="option.is_correct" class="ml-auto text-xs font-bold text-green-700">CORRECT</span>
          </li>
        </ul>
      </div>

      <details class="rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-600">
        <summary class="cursor-pointer font-semibold">Raw API payload (learning aid)</summary>
        <pre class="mt-2 overflow-x-auto text-xs">{{ data }}</pre>
      </details>
    </template>
  </div>
</template>
