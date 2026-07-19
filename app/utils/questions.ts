/**
 * app/utils/* is auto-imported by Nuxt (like composables, but for plain
 * helpers). Replaces Angular's Constants + small MainService helpers.
 */

export const QUESTION_TYPES = [
  { id: 'multiple_choice', value: 'Multiple Choice' },
  { id: 'multiple_select', value: 'Multiple Select' },
  { id: 'ranked', value: 'Ranked' },
  { id: 'essay', value: 'Essay' },
  { id: 'short_answer', value: 'Short Answer' },
] as const

export const questionTypeLabel = (id?: string) =>
  QUESTION_TYPES.find((t) => t.id === id)?.value ?? id ?? '—'

// MainService.stripTags — also used instead of Angular's `slice` pipe
export const stripTags = (html: string | null | undefined, length = 35) => {
  const text = (html ?? '').replace(/<\/?[^>]+(>|$)/g, '')
  return text.length > length ? `${text.slice(0, length)}...` : text
}

export const truncate = (text: string | null | undefined, length = 35) => {
  const value = text ?? ''
  return value.length > length ? `${value.slice(0, length)}...` : value
}
