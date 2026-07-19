/**
 * Shared API types — the Nuxt equivalent of the Angular app's
 * `core/interfaces` folder. The .NET API wraps every response through
 * MappingHelper.formatApiResponse => { success, message, data }.
 */

export interface HTTPRes<T = any> {
  success: boolean
  message: string
  data: T
}

export interface UserInfo {
  id: number
  first_name: string
  last_name: string
  email: string
  role_type: number // 1 = admin, 2 = learner
}

export interface LoginData {
  token: string
  User: UserInfo
}

export interface FoundationalSkillGroup {
  id_foundational_skill_group: number
  foundational_skill_group_name: string
}

export interface FoundationalSkillItem {
  id_foundational_skill_item: number
  id_foundational_skill_group: number
  foundational_skill_item_name: string
}

export interface FoundationalSkillSubItem {
  id_foundational_skill_sub_item: number
  foundational_skill_sub_item_name: string
}

export interface FoundationalInfos {
  foundationalSkillGroups: FoundationalSkillGroup[]
  foundationalSkillItems: FoundationalSkillItem[]
  foundationalSkillSubItems: FoundationalSkillSubItem[]
}

export interface SetQuestionListItem {
  id_set_question: number
  set_question_type_str: string
  foundational_skill_group_name: string
  foundational_skill_item_name: string
  foundational_skill_sub_item_name: string
  is_grouped_question: number | boolean
}

export interface SetQuestionListData {
  next_page: number
  total_page?: number
  total_record?: number
  SetQuestions: SetQuestionListItem[]
}

export interface QuestionFilters {
  id_set_question: string
  set_question_type: string
  is_grouped_question: string
  id_foundational_skill_group: string
  id_foundational_skill_item: string
  id_foundational_skill_sub_item: string
}
