<script setup lang="ts">
import type {
  FoundationalInfos,
  HTTPRes,
  QuestionFilters,
  SetQuestionListData,
  SetQuestionListItem,
} from '~/types/api'

/**
 * Question Set list — migrated from set/question-set (QuestionSetComponent).
 * Route: /set/questions. Protected by the `auth` middleware and rendered
 * inside the `dashboard` layout (definePageMeta below).
 */
definePageMeta({
  layout: 'dashboard',
  middleware: 'auth',
})

useHead({ title: 'Question Set' })
useState('dashboard-title', () => 'Question Set').value = 'Question Set'

const { $api } = useNuxtApp()
const { user } = useAuth()
const { display: alert } = useAlert()

// --- Foundational skill dropdown data -------------------------------------
// useAsyncData = declarative data fetching (SSR-aware, deduped, cached by
// key). Angular fetched this imperatively in ngOnInit via CommonHttpService.
const { data: foundationalInfos } = await useAsyncData(
  'foundational-infos',
  () => $api<HTTPRes<FoundationalInfos>>('Set/getFoundationalInfos'),
  {
    transform: (response) => (response.success ? response.data : null),
    // don't crash SSR if the .NET API is down; page still renders
    default: () => null,
  },
)

// --- Filters + paginated list ----------------------------------------------
const filters = reactive<QuestionFilters>({
  id_set_question: '',
  set_question_type: '',
  is_grouped_question: '',
  id_foundational_skill_group: '',
  id_foundational_skill_item: '',
  id_foundational_skill_sub_item: '',
})

const questions = ref<SetQuestionListItem[]>([])
const pageNumber = ref(1) // API returns next_page; -1 = no more pages
const isLoading = ref(false)
const totalRecords = ref<number | null>(null)

const hasMore = computed(() => pageNumber.value !== -1)

const fetchQuestions = async (replace = false) => {
  if (isLoading.value || !user.value) return
  isLoading.value = true

  // remove empty filter values, exactly like the Angular component did
  const query: Record<string, string | number> = { page_no: pageNumber.value }
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== '' && value !== null) query[key] = value
  })

  try {
    // GET /api/Set/getSetQuestions/{idUser}?page_no=...&<filters>
    const response = await $api<HTTPRes<SetQuestionListData>>(
      `Set/getSetQuestions/${user.value.id}`,
      { query },
    )

    if (response.success) {
      pageNumber.value = response.data.next_page ?? -1
      totalRecords.value = response.data.total_record ?? null
      questions.value = replace
        ? response.data.SetQuestions
        : [...questions.value, ...response.data.SetQuestions]
    }
    else {
      alert(response.message)
    }
  }
  catch {
    alert('Some error occured during processing request.')
  }
  finally {
    isLoading.value = false
  }
}

const onSearch = () => {
  pageNumber.value = 1
  fetchQuestions(true)
}

// --- Infinite scroll --------------------------------------------------------
// Angular used the ngx-infinite-scroll directive; here we use a template
// ref + IntersectionObserver, wired up in lifecycle hooks.
const sentinel = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null

onMounted(() => {
  fetchQuestions(true)

  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting && hasMore.value && !isLoading.value) {
        fetchQuestions()
      }
    },
    { rootMargin: '200px' },
  )
  if (sentinel.value) observer.observe(sentinel.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})

// --- "Create Question" modal (was a MatDialog in Angular) -------------------
const showCreateModal = ref(false)
const selectedType = ref(QUESTION_TYPES[0].id as string)

const confirmCreate = () => {
  showCreateModal.value = false
  alert(
    `Question creation (type "${questionTypeLabel(selectedType)}") was not migrated — this learning project covers the list flow only.`,
  )
}

const viewQuestion = (id: number) => navigateTo(`/set/questions/${id}`)
</script>

<template>
  <div class="mx-auto flex max-w-6xl flex-col gap-4">
    <!-- title row + action buttons -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-2xl font-bold">Set Question</h2>
      <div class="flex flex-wrap gap-2">
        <button class="btn-white" @click="showCreateModal = true">Create Question</button>
        <button class="btn-orange" @click="alert('Question groups were not migrated.')">
          Manage Question Groups
        </button>
        <button class="btn-orange" @click="alert('Question sets were not migrated.')">
          Manage Question Sets
        </button>
      </div>
    </div>

    <!-- filter panel: v-model two-way binds the filters object -->
    <QuestionFilterForm
      v-model="filters"
      :foundational-infos="foundationalInfos"
      @search="onSearch"
      @reset="onSearch"
    />

    <p v-if="totalRecords !== null" class="text-sm text-gray-500">
      {{ questions.length }} of {{ totalRecords }} question(s) loaded
    </p>

    <!-- results -->
    <QuestionTable v-if="questions.length" :questions="questions" @view="viewQuestion" />
    <h3 v-else-if="!isLoading" class="py-10 text-center text-lg text-gray-500">
      No records found.
    </h3>

    <!-- infinite-scroll sentinel + spinner -->
    <div ref="sentinel" class="flex justify-center py-4">
      <div
        v-if="isLoading || hasMore"
        class="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-themis-orange"
      />
      <p v-else-if="questions.length" class="text-sm text-gray-400">
        All questions loaded.
      </p>
    </div>

    <!-- Create Question modal (BaseModal demonstrates slots) -->
    <BaseModal :open="showCreateModal" title="Select Question Type" @close="showCreateModal = false">
      <div class="flex flex-col gap-2">
        <label
          v-for="type in QUESTION_TYPES"
          :key="type.id"
          class="flex cursor-pointer items-center gap-3 rounded-md border border-gray-200 px-3 py-2 hover:bg-gray-50"
        >
          <input v-model="selectedType" type="radio" name="question-type" :value="type.id">
          <span class="text-sm font-medium">{{ type.value }}</span>
        </label>
      </div>

      <template #footer>
        <button class="btn-white" @click="showCreateModal = false">Cancel</button>
        <button class="btn-orange" @click="confirmCreate">Continue</button>
      </template>
    </BaseModal>
  </div>
</template>
