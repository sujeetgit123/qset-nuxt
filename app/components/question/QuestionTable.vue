<script setup lang="ts">
import type { SetQuestionListItem } from '~/types/api'

/**
 * Results table from question-set.component.html. A pure "presentational"
 * component: data in via props, actions out via emits.
 * questionTypeLabel/truncate come auto-imported from app/utils/questions.ts
 * (they replace Angular's getQuestionType() and the `slice` pipe).
 */
defineProps<{
  questions: SetQuestionListItem[]
}>()

const emit = defineEmits<{
  view: [id: number]
}>()
</script>

<template>
  <div class="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
    <table class="w-full text-left text-sm">
      <thead class="bg-gray-200 text-gray-700">
        <tr>
          <th class="px-4 py-3 font-semibold">Q. Id</th>
          <th class="px-4 py-3 font-semibold">Q. Type</th>
          <th class="px-4 py-3 font-semibold">Skill Group</th>
          <th class="px-4 py-3 font-semibold">Skill Item</th>
          <th class="px-4 py-3 font-semibold">Skill Sub Item</th>
          <th class="px-4 py-3 font-semibold">Grouped</th>
          <th class="px-4 py-3 font-semibold">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="question in questions"
          :key="question.id_set_question"
          class="border-t border-gray-100 hover:bg-orange-50/50"
        >
          <td class="px-4 py-3">{{ question.id_set_question }}</td>
          <td class="px-4 py-3">{{ questionTypeLabel(question.set_question_type_str) }}</td>
          <td class="px-4 py-3">{{ truncate(question.foundational_skill_group_name) }}</td>
          <td class="px-4 py-3">{{ truncate(question.foundational_skill_item_name) }}</td>
          <td class="px-4 py-3">{{ truncate(question.foundational_skill_sub_item_name) }}</td>
          <td class="px-4 py-3">{{ question.is_grouped_question ? 'Yes' : 'No' }}</td>
          <td class="px-4 py-3">
            <button class="btn-white !px-3 !py-1" @click="emit('view', question.id_set_question)">
              View
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
