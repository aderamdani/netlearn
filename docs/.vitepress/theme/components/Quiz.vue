<script setup lang="ts">
import { ref, computed } from 'vue'

interface QuizQuestion {
  q: string
  options: string[]
  answer: number
  explain?: string
}

const props = defineProps<{
  title?: string
  questions: QuizQuestion[]
}>()

const selected = ref<(number | null)[]>(props.questions.map(() => null))
const submitted = ref(false)

const score = computed(
  () =>
    props.questions.reduce(
      (acc, q, i) => acc + (selected.value[i] === q.answer ? 1 : 0),
      0
    )
)

function pick(qi: number, oi: number) {
  if (submitted.value) return
  selected.value[qi] = oi
}

function submit() {
  submitted.value = true
}

function reset() {
  selected.value = props.questions.map(() => null)
  submitted.value = false
}

function stateClass(qi: number, oi: number) {
  if (!submitted.value) {
    return selected.value[qi] === oi ? 'is-selected' : ''
  }
  const correct = props.questions[qi].answer
  if (oi === correct) return 'is-correct'
  if (selected.value[qi] === oi && oi !== correct) return 'is-wrong'
  return ''
}
</script>

<template>
  <div class="nl-quiz">
    <div class="nl-quiz__head">
      <span class="nl-quiz__badge">Quiz</span>
      <strong>{{ title ?? 'Uji Pemahaman' }}</strong>
    </div>

    <div
      v-for="(item, qi) in questions"
      :key="qi"
      class="nl-quiz__item"
    >
      <p class="nl-quiz__q">{{ qi + 1 }}. {{ item.q }}</p>
      <ul class="nl-quiz__options">
        <li
          v-for="(opt, oi) in item.options"
          :key="oi"
          :class="['nl-quiz__opt', stateClass(qi, oi)]"
          @click="pick(qi, oi)"
        >
          <span class="nl-quiz__marker">{{ String.fromCharCode(65 + oi) }}</span>
          <span>{{ opt }}</span>
        </li>
      </ul>
      <p
        v-if="submitted && item.explain"
        class="nl-quiz__explain"
      >
        {{ item.explain }}
      </p>
    </div>

    <div class="nl-quiz__actions">
      <button
        v-if="!submitted"
        class="nl-quiz__btn"
        :disabled="selected.some((s) => s === null)"
        @click="submit"
      >
        Periksa Jawaban
      </button>
      <template v-else>
        <span class="nl-quiz__score">
          Skor: {{ score }} / {{ questions.length }}
        </span>
        <button class="nl-quiz__btn nl-quiz__btn--ghost" @click="reset">
          Ulangi
        </button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.nl-quiz {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1.25rem 1.5rem;
  margin: 2rem 0;
  background: var(--vp-c-bg-soft);
}
.nl-quiz__head {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 1rem;
  font-size: 1.05rem;
}
.nl-quiz__badge {
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.15rem 0.5rem;
  border-radius: 6px;
}
.nl-quiz__item {
  margin-bottom: 1.25rem;
}
.nl-quiz__q {
  font-weight: 600;
  margin: 0 0 0.6rem;
}
.nl-quiz__options {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}
.nl-quiz__opt {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.55rem 0.8rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
  background: var(--vp-c-bg);
}
.nl-quiz__opt:hover {
  border-color: var(--vp-c-brand-3);
}
.nl-quiz__marker {
  flex: 0 0 1.5rem;
  height: 1.5rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 700;
  font-size: 0.8rem;
}
.nl-quiz__opt.is-selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.nl-quiz__opt.is-correct {
  border-color: #16a34a;
  background: rgba(22, 163, 74, 0.12);
}
.nl-quiz__opt.is-wrong {
  border-color: #dc2626;
  background: rgba(220, 38, 38, 0.12);
}
.nl-quiz__explain {
  margin: 0.6rem 0 0;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  border-left: 3px solid var(--vp-c-brand-1);
  padding-left: 0.75rem;
}
.nl-quiz__actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.5rem;
}
.nl-quiz__btn {
  background: var(--vp-c-brand-1);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease;
}
.nl-quiz__btn:hover:not(:disabled) {
  background: var(--vp-c-brand-2);
}
.nl-quiz__btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.nl-quiz__btn--ghost {
  background: transparent;
  color: var(--vp-c-brand-1);
  border: 1px solid var(--vp-c-brand-1);
}
.nl-quiz__btn--ghost:hover {
  background: var(--vp-c-brand-soft);
}
.nl-quiz__score {
  font-weight: 700;
  color: var(--vp-c-brand-1);
}
</style>
