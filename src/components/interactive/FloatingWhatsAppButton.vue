<template>
  <div
    v-if="whatsAppUrl"
    class="fixed right-5 bottom-6 z-[70] flex flex-col items-end gap-3 sm:right-6"
  >
    <Transition
      enter-active-class="transition-all duration-300"
      leave-active-class="transition-all duration-300"
      enter-from-class="translate-y-4 scale-75 opacity-0"
      leave-to-class="translate-y-4 scale-75 opacity-0"
    >
      <button
        v-if="showScrollButton"
        type="button"
        @click="scrollToTop"
        class="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-navy-100 bg-white text-navy-700 shadow-lg transition-all hover:scale-105 hover:text-navy-900"
        aria-label="Scroll to top"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </Transition>

    <a
      :href="whatsAppUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all hover:scale-105 hover:bg-[#1fb85a]"
      aria-label="Chat on WhatsApp"
    >
      <svg class="h-7 w-7" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M26.576 5.363c-2.69-2.69-6.406-4.354-10.511-4.354-8.209 0-14.865 6.655-14.865 14.865 0 2.732 0.737 5.291 2.022 7.491l-2.147 7.632 7.879-2.067c2.051 1.139 4.498 1.809 7.102 1.809 8.209-0.003 14.862-6.659 14.862-14.868 0-4.103-1.662-7.817-4.349-10.507zM16.062 28.228c-2.319 0-4.489-0.64-6.342-1.753l-0.451-0.267-4.675 1.227 1.247-4.559-0.294-0.467c-1.185-1.862-1.889-4.131-1.889-6.565 0-6.822 5.531-12.353 12.353-12.353s12.353 5.531 12.353 12.353c0 6.822-5.53 12.353-12.353 12.353zM22.838 18.977c-0.371-0.186-2.197-1.083-2.537-1.208-0.341-0.124-0.589-0.185-0.837 0.187-0.246 0.371-0.958 1.207-1.175 1.455-0.216 0.249-0.434 0.279-0.805 0.094-1.15-0.466-2.138-1.087-2.997-1.852-0.799-0.74-1.484-1.587-2.037-2.521-0.216-0.371-0.023-0.572 0.162-0.757 0.167-0.166 0.372-0.434 0.557-0.65 0.146-0.179 0.271-0.384 0.366-0.604 0.097-0.2 0.049-0.371-0.047-0.557-0.094-0.186-0.836-2.014-1.145-2.758-0.302-0.724-0.609-0.625-0.836-0.637-0.216-0.010-0.464-0.012-0.712-0.012-0.395 0.010-0.746 0.188-0.988 0.463-0.802 0.761-1.3 1.834-1.3 3.023 0.131 1.467 0.681 2.784 1.527 3.857 1.604 2.379 3.742 4.282 6.251 5.564 0.548 0.248 1.25 0.513 1.968 0.74 0.442 0.14 0.951 0.221 1.479 0.221 0.303 0 0.601-0.027 0.889-0.078 1.069-0.223 1.956-0.868 2.497-1.749 0.165-0.366 0.261-0.793 0.261-1.242 0-0.185-0.016-0.366-0.047-0.542-0.092-0.155-0.34-0.247-0.712-0.434z" />
      </svg>
    </a>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

const DEFAULT_WHATSAPP_NUMBER = '353834340140'
const DEFAULT_WHATSAPP_MESSAGE =
  'Hi Retail Ctrl, I would like to learn more about your solutions.'

const configuredNumber = import.meta.env.PUBLIC_WHATSAPP_NUMBER?.trim()
const configuredMessage = import.meta.env.PUBLIC_WHATSAPP_MESSAGE?.trim()

function normalizeWhatsAppNumber(value: string) {
  const digits = value.replace(/\D/g, '')
  if (!digits) return ''

  if (digits.startsWith('00')) {
    return digits.slice(2)
  }

  if (digits.startsWith('0')) {
    return `353${digits.slice(1)}`
  }

  return digits
}

const normalizedNumber = normalizeWhatsAppNumber(
  configuredNumber || DEFAULT_WHATSAPP_NUMBER
)
const message = configuredMessage || DEFAULT_WHATSAPP_MESSAGE

const whatsAppUrl = computed(() => {
  if (!normalizedNumber) return ''

  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${normalizedNumber}${query}`
})

const showScrollButton = ref(false)

function handleScroll() {
  showScrollButton.value = window.scrollY > 300
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
