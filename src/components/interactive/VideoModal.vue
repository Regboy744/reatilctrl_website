<template>
  <div>
    <!-- Trigger: Video thumbnail -->
    <button
      @click="open"
      class="group relative block w-full cursor-pointer overflow-hidden rounded-lg shadow-2xl shadow-navy-950/40 transition-all duration-500 hover:shadow-green-500/20 focus:outline-none"
      aria-label="Play promotional video"
    >
      <!-- Branded mockup placeholder -->
      <div class="relative aspect-video w-full overflow-hidden rounded-lg bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950">
        <!-- Dot grid overlay -->
        <div class="absolute inset-0 hero-dot-grid opacity-40" />

        <!-- Fake dashboard silhouette -->
        <div class="absolute inset-4 flex flex-col gap-3 sm:inset-6">
          <!-- Top bar -->
          <div class="flex items-center gap-2">
            <div class="h-2.5 w-2.5 rounded-full bg-green-500/60" />
            <div class="h-2 w-20 rounded-full bg-navy-600/40" />
            <div class="ml-auto h-2 w-16 rounded-full bg-navy-600/30" />
          </div>

          <!-- Content area -->
          <div class="flex flex-1 gap-3">
            <!-- Sidebar -->
            <div class="hidden w-1/5 flex-col gap-2 sm:flex">
              <div class="h-2 w-full rounded-full bg-navy-600/30" />
              <div class="h-2 w-4/5 rounded-full bg-navy-600/20" />
              <div class="h-2 w-3/5 rounded-full bg-green-500/30" />
              <div class="h-2 w-4/5 rounded-full bg-navy-600/20" />
              <div class="h-2 w-2/3 rounded-full bg-navy-600/20" />
            </div>

            <!-- Main -->
            <div class="flex flex-1 flex-col gap-2">
              <!-- Chart bars -->
              <div class="flex flex-1 items-end gap-1.5 px-2 sm:gap-2 sm:px-4">
                <div class="w-full rounded-t bg-navy-600/30 transition-all duration-500 group-hover:bg-navy-600/40" style="height: 35%" />
                <div class="w-full rounded-t bg-navy-600/30 transition-all duration-500 group-hover:bg-navy-600/40" style="height: 55%" />
                <div class="w-full rounded-t bg-green-500/40 transition-all duration-500 group-hover:bg-green-500/60" style="height: 85%" />
                <div class="w-full rounded-t bg-green-500/50 transition-all duration-500 group-hover:bg-green-500/70" style="height: 70%" />
                <div class="w-full rounded-t bg-navy-600/30 transition-all duration-500 group-hover:bg-navy-600/40" style="height: 45%" />
                <div class="w-full rounded-t bg-green-500/40 transition-all duration-500 group-hover:bg-green-500/60" style="height: 90%" />
                <div class="w-full rounded-t bg-navy-600/30 transition-all duration-500 group-hover:bg-navy-600/40" style="height: 60%" />
                <div class="w-full rounded-t bg-green-500/50 transition-all duration-500 group-hover:bg-green-500/70" style="height: 75%" />
              </div>
              <!-- Bottom stats row -->
              <div class="flex gap-2">
                <div class="flex-1 rounded bg-navy-700/30 p-1.5 sm:p-2">
                  <div class="h-1.5 w-8 rounded-full bg-green-400/40" />
                  <div class="mt-1 h-1 w-12 rounded-full bg-navy-500/30" />
                </div>
                <div class="flex-1 rounded bg-navy-700/30 p-1.5 sm:p-2">
                  <div class="h-1.5 w-10 rounded-full bg-green-400/40" />
                  <div class="mt-1 h-1 w-8 rounded-full bg-navy-500/30" />
                </div>
                <div class="hidden flex-1 rounded bg-navy-700/30 p-1.5 sm:flex sm:flex-col sm:p-2">
                  <div class="h-1.5 w-6 rounded-full bg-green-400/40" />
                  <div class="mt-1 h-1 w-10 rounded-full bg-navy-500/30" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Brand overlay -->
        <div class="absolute right-3 bottom-3 sm:right-4 sm:bottom-4">
          <span class="text-xs font-bold tracking-wider text-navy-500/60 sm:text-sm">
            Retail<span class="text-green-500/60">Ctrl</span>
          </span>
        </div>

        <!-- Play button centred -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="play-btn-pulse flex h-16 w-16 items-center justify-center rounded-full bg-green-600 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-green-500 sm:h-20 sm:w-20">
            <svg
              class="ml-1 h-7 w-7 text-white sm:h-8 sm:w-8"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        <!-- Hover overlay -->
        <div class="absolute inset-0 bg-green-500/0 transition-colors duration-500 group-hover:bg-green-500/5" />
      </div>
    </button>

    <!-- Caption below thumbnail -->
    <div class="mt-4 text-center">
      <p class="text-sm font-medium text-navy-300">
        See our delivery approach
      </p>
      <p class="mt-1 flex items-center justify-center gap-2 text-xs text-navy-400">
        <span class="inline-flex items-center gap-1 rounded-full bg-navy-800 px-2.5 py-0.5">
          <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          1 min
        </span>
        <span>No prep required</span>
      </p>
    </div>

    <!-- Modal overlay -->
    <Teleport v-if="isMounted" to="#modal-root">
      <Transition name="modal">
        <div
          v-if="isOpen"
          class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          @keydown.escape="close"
        >
          <!-- Backdrop -->
          <div
            class="absolute inset-0 bg-navy-950/90 backdrop-blur-md"
            @click="close"
          />

          <!-- Modal content -->
          <div class="relative z-10 w-full max-w-5xl">
            <!-- Close button -->
            <button
              @click="close"
              class="absolute -top-12 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close video"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <!-- Video container -->
            <div class="relative aspect-video w-full overflow-hidden rounded-lg bg-navy-900 shadow-2xl">
              <iframe
                v-if="isOpen"
                :src="embedUrl"
                class="absolute inset-0 h-full w-full"
                frameborder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowfullscreen
              />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = withDefaults(
  defineProps<{
    vimeoId?: string
  }>(),
  {
    vimeoId: '',
  }
)

const isOpen = ref(false)
const isMounted = ref(false)

const embedUrl = computed(() => {
  if (!props.vimeoId) return ''
  return `https://player.vimeo.com/video/${props.vimeoId}?autoplay=1&title=0&byline=0&portrait=0`
})

function open() {
  isOpen.value = true
  document.body.style.overflow = 'hidden'
}

function close() {
  isOpen.value = false
  document.body.style.overflow = ''
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) {
    close()
  }
}

onMounted(() => {
  isMounted.value = true
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.modal-enter-active {
  transition: opacity 0.3s ease;
}
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .relative {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.3s ease;
}
.modal-leave-active .relative {
  transition: transform 0.2s ease,
              opacity 0.2s ease;
}
.modal-enter-from .relative {
  transform: scale(0.95);
  opacity: 0;
}
.modal-leave-to .relative {
  transform: scale(0.97);
  opacity: 0;
}
</style>
