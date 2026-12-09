<script lang="ts" setup>
import { onMounted, onUnmounted, ref, watchEffect } from 'vue'
import { useTheme } from '../composables/useTheme.ts'

const desktopQuery = window.matchMedia('(min-width: 64rem)')
const hour = new Date().getHours()

const { theme, cycleTheme } = useTheme()

const isDesktop = ref(desktopQuery.matches)
const isOpen = ref(isDesktop.value)

const onBreakpointChange = (e: MediaQueryListEvent) => {
  isDesktop.value = e.matches
  isOpen.value = e.matches
}

onMounted(() => desktopQuery.addEventListener('change', onBreakpointChange))
onUnmounted(() => desktopQuery.removeEventListener('change', onBreakpointChange))

watchEffect(() => {
  document.body.classList.toggle('overflow-hidden', isOpen.value && !isDesktop.value)
})

const toggleSidebar = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-300 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      @click="isOpen = false"
      class="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-sm lg:hidden"
      aria-hidden="true"
    />
  </Transition>
  <aside
    id="sidebar"
    :class="[
      'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white',
      'transition-transform duration-300 ease-in-out',
      'dark:border-slate-700 dark:bg-slate-900',
      isOpen ? 'translate-x-0 shadow-xl lg:shadow-none' : '-translate-x-full',
    ]"
  ></aside>
  <div
    :class="[
      'flex min-h-screen flex-col transition-[padding] duration-300 ease-in-out',
      isOpen && 'lg:pl-64',
    ]"
  >
    <header
      :class="[
        'sticky top-0 z-20',
        'flex shrink-0 items-center gap-3',
        'h-16 px-4',
        'border-b border-slate-200',
        'bg-slate-50/90 backdrop-blur',
        'sm:px-6',
        'dark:border-slate-700 dark:bg-slate-800/90',
      ]"
    >
      <button
        type="button"
        class="btn-icon -ml-2"
        @click="toggleSidebar"
        aria-controls="sidebar"
        :aria-expanded="isOpen"
      >
        <span class="icon-[lucide--menu]"></span>
        <span class="sr-only">Toggle menu</span>
      </button>

      <div class="min-w-0 flex-1">
        <p class="truncate text-lg font-semibold tracking-tight">
          <span v-if="hour < 12">Good morning</span>
          <span v-else-if="hour < 18">Good afternoon</span>
          <span v-else>Good evening</span>,
          <span class="text-gradient">Laura</span>
        </p>
        <p class="hidden truncate text-sm text-slate-600 sm:block dark:text-slate-300">
          Here's what's happening today.
        </p>
      </div>

      <button type="button" class="btn-icon" @click="cycleTheme">
        <span v-if="theme === 'system'" class="icon-[lucide--monitor]"></span>
        <span v-else-if="theme === 'light'" class="icon-[lucide--sun]"></span>
        <span v-else-if="theme === 'dark'" class="icon-[lucide--moon]"></span>
      </button>
    </header>
    <main class="flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <slot />
    </main>
  </div>
</template>
