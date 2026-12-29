<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

import ModalBase from '@/commons/ModalBase.vue'
import { useDailyPhrase } from '@/composables/useDailyPhrase'

import type { Phrase } from '@/interfaces/phrase'

const { getDailyPhrase, markDailyPhraseShown } = useDailyPhrase()

const open = ref(false)
const phrase = ref<Phrase | null>(null)
let cancelled = false

onMounted(async () => {
  const next = await getDailyPhrase()
  if (cancelled || !next) return

  phrase.value = next
  open.value = true
  markDailyPhraseShown()
})

onUnmounted(() => {
  cancelled = true
})
</script>

<template>
  <ModalBase v-model="open" max-width="sm" centered>
    <div
      v-if="phrase"
      class="px-6 py-6 text-gray-800 dark:text-gray-100
      border border-3 border-brand-orange rounded-lg
      "
    >
      <p class="text-lg font-semibold  tracking-wide text-brand-orange">
        Tu frase del día es:
      </p>
      <p class="mt-3 text-xl text-gray-900 dark:text-white leading-6 fond-bold">
        {{ phrase.text }}
      </p>
      <p
        v-if="phrase.author"
        class="mt-3 text-end text-md text-gray-500 dark:text-gray-300"
      >
       {{ phrase.author }}
      </p>
    </div>
  </ModalBase>
</template>
