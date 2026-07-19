<script setup lang="ts">
import type { FoundationalInfos, QuestionFilters } from '~/types/api'

/**
 * Filter panel from question-set.component.html, as a reusable child
 * component. Demonstrates:
 *  - defineModel(): two-way binding of the filters object (v-model)
 *  - props (foundational data comes from the parent, which fetched it)
 *  - emits (search/reset events back to the parent)
 *  - computed: dependent dropdown (skill items filtered by selected group)
 *  - watch: selecting a new group resets the dependent item field
 *    (Angular did this imperatively in foundationalSkillGroupOnChange)
 */
const filters = defineModel<QuestionFilters>({ required: true })

const props = defineProps<{
  foundationalInfos: FoundationalInfos | null
}>()

const emit = defineEmits<{
  search: []
  reset: []
}>()

const skillItems = computed(() => {
  const group = filters.value.id_foundational_skill_group
  if (!group || !props.foundationalInfos) return []
  return props.foundationalInfos.foundationalSkillItems.filter(
    (item) => String(item.id_foundational_skill_group) === String(group),
  )
})

watch(
  () => filters.value.id_foundational_skill_group,
  () => {
    filters.value.id_foundational_skill_item = ''
  },
)

const onReset = () => {
  Object.keys(filters.value).forEach((key) => {
    filters.value[key as keyof QuestionFilters] = ''
  })
  emit('reset')
}
</script>

<template>
  <!-- .shadedBlock equivalent -->
  <form
    class="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:grid-cols-2"
    @submit.prevent="emit('search')"
  >
    <div>
      <label for="questionId" class="label-text">Question Id</label>
      <input
        id="questionId"
        v-model="filters.id_set_question"
        type="number"
        min="1"
        class="custom-input"
        placeholder="e.g. 42"
      >
    </div>

    <div>
      <label for="questionType" class="label-text">Question Type</label>
      <select id="questionType" v-model="filters.set_question_type" class="custom-input">
        <option value="">Select</option>
        <option v-for="type in QUESTION_TYPES" :key="type.id" :value="type.id">
          {{ type.value }}
        </option>
      </select>
    </div>

    <div>
      <label for="skillGroup" class="label-text">Foundational Skill Group</label>
      <select id="skillGroup" v-model="filters.id_foundational_skill_group" class="custom-input">
        <option value="">Select</option>
        <option
          v-for="group in foundationalInfos?.foundationalSkillGroups ?? []"
          :key="group.id_foundational_skill_group"
          :value="group.id_foundational_skill_group"
        >
          {{ group.foundational_skill_group_name }}
        </option>
      </select>
    </div>

    <div>
      <label for="skillItem" class="label-text">Foundational Skill Item</label>
      <select
        id="skillItem"
        v-model="filters.id_foundational_skill_item"
        class="custom-input"
        :disabled="!skillItems.length"
      >
        <option value="">Select</option>
        <option
          v-for="item in skillItems"
          :key="item.id_foundational_skill_item"
          :value="item.id_foundational_skill_item"
        >
          {{ item.foundational_skill_item_name }}
        </option>
      </select>
    </div>

    <div>
      <label for="skillSubItem" class="label-text">Foundational Skill Sub Item</label>
      <select id="skillSubItem" v-model="filters.id_foundational_skill_sub_item" class="custom-input">
        <option value="">Select</option>
        <option
          v-for="sub in foundationalInfos?.foundationalSkillSubItems ?? []"
          :key="sub.id_foundational_skill_sub_item"
          :value="sub.id_foundational_skill_sub_item"
        >
          {{ sub.foundational_skill_sub_item_name }}
        </option>
      </select>
    </div>

    <div>
      <label for="isGrouped" class="label-text">Is Grouped Question</label>
      <select id="isGrouped" v-model="filters.is_grouped_question" class="custom-input">
        <option value="">Select</option>
        <option value="0">No</option>
        <option value="1">Yes</option>
      </select>
    </div>

    <div class="flex items-end justify-end gap-2 sm:col-span-2">
      <button type="button" class="btn-orange" @click="onReset">Clear Filter</button>
      <button type="submit" class="btn-white">Search</button>
    </div>
  </form>
</template>
