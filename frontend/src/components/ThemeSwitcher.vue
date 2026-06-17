<template>
  <div class="relative" ref="containerRef">
    <button
      @click="togglePanel"
      class="flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200"
      :style="buttonStyle"
      @mouseenter="setHoverStyle({ borderColor: theme.colors.borderHover })"
      @mouseleave="setHoverStyle({})"
    >
      <span class="text-lg">{{ theme.currentTheme.icon }}</span>
      <span class="text-sm">{{ theme.currentTheme.name }}</span>
      <span class="text-xs" :style="{ color: theme.colors.textMuted }">▼</span>
    </button>

    <Transition name="fade">
      <div
        v-if="isOpen"
        class="absolute right-0 top-full mt-2 rounded-xl shadow-xl z-50 w-72 overflow-hidden"
        :style="{
          background: theme.colors.bgCard,
          border: `1px solid ${theme.colors.border}`,
        }"
      >
        <div
          class="px-4 py-3 border-b"
          :style="{ borderColor: theme.colors.border }"
        >
          <h4
            class="font-bold text-sm"
            :style="{ color: theme.colors.textAccent }"
          >
            🎨 主题切换中心
          </h4>
          <p
            class="text-xs mt-1"
            :style="{ color: theme.colors.textMuted }"
          >
            选择适合你的视觉方案
          </p>
        </div>

        <div class="p-2 max-h-80 overflow-y-auto">
          <button
            v-for="t in theme.allThemes"
            :key="t.id"
            @click="selectTheme(t.id)"
            class="w-full flex items-center gap-3 px-3 py-3 rounded-lg mb-1 transition-all duration-200"
            :class="{ 'ring-2': theme.currentThemeId === t.id }"
            :style="{
              background: theme.currentThemeId === t.id
                ? t.colors.bgButtonActive + '20'
                : 'transparent',
              ringColor: t.colors.bgButton,
            }"
            @mouseenter="hoverThemeId = t.id"
            @mouseleave="hoverThemeId = null"
          >
            <div
              class="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
              :style="{
                background: t.colors.bgCard,
                border: `2px solid ${t.colors.border}`,
              }"
            >
              {{ t.icon }}
            </div>
            <div class="flex-1 text-left">
              <div
                class="font-semibold text-sm"
                :style="{ color: t.colors.textPrimary }"
              >
                {{ t.name }}
              </div>
              <div
                class="text-xs"
                :style="{ color: t.colors.textMuted }"
              >
                {{ t.description }}
              </div>
            </div>
            <div class="flex gap-1">
              <div
                class="w-3 h-3 rounded-full"
                :style="{ background: t.colors.dotActive }"
              />
              <div
                class="w-3 h-3 rounded-full"
                :style="{ background: t.colors.bgButton }"
              />
              <div
                class="w-3 h-3 rounded-full"
                :style="{ background: t.colors.bgSuccess }"
              />
            </div>
            <div
              v-if="theme.currentThemeId === t.id"
              class="text-sm"
              :style="{ color: t.colors.bgSuccess }"
            >
              ✓
            </div>
          </button>
        </div>

        <div
          class="px-4 py-3 border-t flex items-center justify-between"
          :style="{ borderColor: theme.colors.border }"
        >
          <span
            class="text-xs"
            :style="{ color: theme.colors.textMuted }"
          >
            当前应用于：全部模块
          </span>
          <div class="flex gap-1">
            <span
              class="text-xs px-2 py-1 rounded"
              :style="{
                background: theme.colors.bgInput,
                color: theme.colors.textSecondary,
              }"
            >
              学习区
            </span>
            <span
              class="text-xs px-2 py-1 rounded"
              :style="{
                background: theme.colors.bgInput,
                color: theme.colors.textSecondary,
              }"
            >
              速查表
            </span>
            <span
              class="text-xs px-2 py-1 rounded"
              :style="{
                background: theme.colors.bgInput,
                color: theme.colors.textSecondary,
              }"
            >
              导出
            </span>
          </div>
        </div>
      </div>
    </Transition>

    <div
      v-if="isOpen"
      class="fixed inset-0 z-40"
      @click="isOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { useThemeStore } from '../store/theme'
import type { ThemeId } from '../types/theme'

const theme = useThemeStore()
const isOpen = ref(false)
const hoverThemeId = ref<string | null>(null)
const containerRef = ref<HTMLElement | null>(null)
const hoverStyle = reactive<Record<string, string>>({})

const buttonStyle = computed(() => ({
  background: theme.colors.bgCard,
  border: `1px solid ${theme.colors.border}`,
  color: theme.colors.textPrimary,
  ...hoverStyle,
}))

function setHoverStyle(style: Record<string, string>) {
  Object.keys(hoverStyle).forEach(key => delete hoverStyle[key])
  Object.assign(hoverStyle, style)
}

function togglePanel() {
  isOpen.value = !isOpen.value
}

function selectTheme(id: string) {
  theme.setTheme(id as ThemeId)
}

function handleClickOutside(e: MouseEvent) {
  if (containerRef.value && !containerRef.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
