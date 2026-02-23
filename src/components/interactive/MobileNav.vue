<template>
  <div class="lg:hidden">
    <!-- Hamburger button -->
    <button
      @click="isOpen = !isOpen"
      class="flex h-10 w-10 items-center justify-center rounded-lg text-navy-600 transition-colors duration-300 hover:bg-navy-50"
      :aria-label="isOpen ? 'Close menu' : 'Open menu'"
      :aria-expanded="isOpen"
    >
      <svg
        v-if="!isOpen"
        class="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M4 6h16M4 12h16M4 18h16"
        />
      </svg>
      <svg
        v-else
        class="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>

    <!-- Mobile menu overlay -->
    <Transition name="fade">
      <div
        v-if="isOpen"
        class="fixed inset-0 top-[73px] z-40 bg-black/20 backdrop-blur-sm"
        @click="isOpen = false"
      />
    </Transition>

    <!-- Mobile menu panel -->
    <Transition name="slide">
      <div
        v-if="isOpen"
        class="fixed top-[73px] right-0 left-0 z-50 border-b border-navy-100 bg-white shadow-lg"
      >
        <nav class="mx-auto max-w-7xl px-6 py-6">
          <ul class="space-y-1">
            <li v-for="link in navLinks" :key="link.href">
              <a
                :href="link.href"
                class="block rounded-lg px-4 py-3 text-base font-medium text-navy-700 transition-colors hover:bg-navy-50 hover:text-navy-900"
                @click="isOpen = false"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
          <div class="mt-6 space-y-3 border-t border-navy-100 pt-6">
            <a
              href="https://app.retailctrl.com"
              class="block rounded-lg px-4 py-3 text-center text-base font-medium text-navy-700 transition-colors hover:bg-navy-50"
            >
              Sign In
            </a>
            <a
              href="/contact"
              class="block rounded-lg bg-green-600 px-4 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-green-700"
            >
              Book a Demo
            </a>
          </div>
        </nav>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  navLinks: { label: string; href: string }[]
}>()

const isOpen = ref(false)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.2s ease, opacity 0.2s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateY(-8px);
  opacity: 0;
}
</style>
