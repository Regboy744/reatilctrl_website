<template>
  <Teleport to="#modal-root">
    <Transition name="cookie-banner">
      <div
        v-if="visible"
        class="fixed bottom-0 left-0 right-0 z-[90] p-4 sm:p-6"
      >
        <div
          class="mx-auto flex max-w-4xl flex-col items-start gap-4 rounded-xl border border-navy-100 bg-white p-5 shadow-lg sm:flex-row sm:items-center sm:gap-6 sm:p-6"
        >
          <!-- Text -->
          <div class="flex-1 text-sm leading-relaxed text-navy-600">
            <p>
              We use cookies to improve your experience and analyse site traffic.
              By clicking "Accept", you consent to our use of cookies. See our
              <a
                href="/privacy"
                class="font-medium text-green-600 underline underline-offset-2 hover:text-green-700"
              >Privacy Policy</a>
              for details.
            </p>
          </div>

          <!-- Actions -->
          <div class="flex shrink-0 items-center gap-3">
            <button
              @click="decline"
              class="cursor-pointer rounded-lg border border-navy-200 px-4 py-2 text-sm font-medium text-navy-600 transition-colors hover:bg-navy-50"
            >
              Decline
            </button>
            <button
              @click="accept"
              class="cursor-pointer rounded-lg bg-green-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const STORAGE_KEY = 'rc-cookie-consent'
const visible = ref(false)

onMounted(() => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    visible.value = true
  }
})

function accept() {
  localStorage.setItem(STORAGE_KEY, 'accepted')
  visible.value = false
}

function decline() {
  localStorage.setItem(STORAGE_KEY, 'declined')
  visible.value = false
}
</script>

<style scoped>
.cookie-banner-enter-active {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.4s ease;
}
.cookie-banner-leave-active {
  transition: transform 0.25s ease,
              opacity 0.25s ease;
}
.cookie-banner-enter-from {
  transform: translateY(100%);
  opacity: 0;
}
.cookie-banner-leave-to {
  transform: translateY(24px);
  opacity: 0;
}
</style>
