<template>
  <div
    class="min-h-screen p-4 flex flex-col gap-4 max-w-6xl mx-auto theme-transition"
    :style="{ background: theme.colors.bg }"
  >
    <header class="flex items-center justify-between flex-wrap gap-4">
      <h1
        class="text-3xl font-bold theme-transition"
        :style="{ color: theme.colors.textAccent }"
      >
        盲文翻译与触觉学习器
      </h1>
      <ThemeSwitcher />
    </header>

    <div class="flex gap-2 flex-wrap">
      <button
        v-for="t in tabs"
        :key="t.id"
        @click="activeTab = t.id"
        class="px-4 py-2 rounded text-sm theme-transition"
        :style="getTabStyle(t.id)"
      >
        {{ t.label }}
      </button>
    </div>

    <div v-if="activeTab === 'translate'" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        class="rounded-xl p-4 theme-transition"
        :style="getCardStyle()"
      >
        <h3
          class="font-bold mb-2 theme-transition"
          :style="{ color: theme.colors.textAccent }"
        >
          文本输入
        </h3>
        <textarea
          v-model="store.inputText"
          @input="store.translate()"
          class="w-full h-32 rounded p-3 resize-none outline-none theme-transition"
          :style="getInputStyle()"
          placeholder="输入英文文本..."
        />
      </div>
      <div
        class="rounded-xl p-4 theme-transition"
        :style="getCardStyle()"
      >
        <h3
          class="font-bold mb-2 theme-transition"
          :style="{ color: theme.colors.textAccent }"
        >
          盲文输出
        </h3>
        <div
          class="text-4xl tracking-wider h-16 theme-transition"
          :style="{ color: theme.colors.textAccent }"
        >
          {{ store.brailleUnicode }}
        </div>
        <div class="flex flex-wrap gap-2 mt-3">
          <BrailleCell
            v-for="(dots, i) in store.brailleOutput"
            :key="i"
            :dots="dots"
            :size="40"
          />
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'learn'" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        class="rounded-xl p-4 flex flex-col items-center gap-4 theme-transition"
        :style="getCardStyle()"
      >
        <h3
          class="font-bold theme-transition"
          :style="{ color: theme.colors.textAccent }"
        >
          猜盲文
        </h3>
        <div v-if="!store.quizChar">
          <button
            @click="store.generateQuiz()"
            class="px-6 py-3 rounded-lg text-lg theme-transition"
            :style="getButtonStyle()"
          >
            开始训练
          </button>
        </div>
        <div v-else class="flex flex-col items-center gap-3 w-full">
          <div
            class="text-7xl font-bold theme-transition"
            :style="{ color: theme.colors.textAccent }"
          >
            {{ store.quizChar }}
          </div>
          <div
            class="text-sm theme-transition"
            :style="{ color: theme.colors.textMuted }"
          >
            点击下方 6 点阵选择对应盲文
          </div>
          <div
            class="grid grid-cols-2 gap-2 p-4 rounded-xl theme-transition"
            :style="{ background: theme.colors.bgInput }"
          >
            <button
              v-for="d in 6"
              :key="d"
              @click="store.toggleDot(d)"
              class="w-14 h-14 rounded-full border-2 transition-all theme-transition flex items-center justify-center"
              :style="getDotButtonStyle(d)"
            >
              <span class="text-xs">{{ d }}</span>
            </button>
          </div>
          <button
            @click="store.checkQuizAnswer()"
            class="px-6 py-2 rounded theme-transition"
            :style="getButtonStyle()"
          >
            确认
          </button>
        </div>
      </div>
      <div
        class="rounded-xl p-4 theme-transition"
        :style="getCardStyle()"
      >
        <div class="flex justify-between mb-2">
          <h3
            class="font-bold theme-transition"
            :style="{ color: theme.colors.textAccent }"
          >
            统计
          </h3>
          <button
            @click="store.resetScore()"
            class="text-xs hover:underline theme-transition"
            :style="{ color: theme.colors.bgError }"
          >
            重置
          </button>
        </div>
        <div class="grid grid-cols-3 gap-2 text-center mb-3">
          <div
            class="rounded p-2 theme-transition"
            :style="{ background: theme.colors.bgInput }"
          >
            <div
              class="text-2xl font-bold theme-transition"
              :style="{ color: theme.colors.bgSuccess }"
            >
              {{ store.score.correct }}
            </div>
            <div
              class="text-xs theme-transition"
              :style="{ color: theme.colors.textMuted }"
            >
              正确
            </div>
          </div>
          <div
            class="rounded p-2 theme-transition"
            :style="{ background: theme.colors.bgInput }"
          >
            <div
              class="text-2xl font-bold theme-transition"
              :style="{ color: theme.colors.bgError }"
            >
              {{ store.score.total - store.score.correct }}
            </div>
            <div
              class="text-xs theme-transition"
              :style="{ color: theme.colors.textMuted }"
            >
              错误
            </div>
          </div>
          <div
            class="rounded p-2 theme-transition"
            :style="{ background: theme.colors.bgInput }"
          >
            <div
              class="text-2xl font-bold theme-transition"
              :style="{ color: theme.colors.textAccent }"
            >
              {{ store.score.total ? Math.round(store.score.correct / store.score.total * 100) : 0 }}%
            </div>
            <div
              class="text-xs theme-transition"
              :style="{ color: theme.colors.textMuted }"
            >
              正确率
            </div>
          </div>
        </div>
        <div class="space-y-1 max-h-48 overflow-y-auto">
          <div
            v-for="(h, i) in store.history.slice(0, 20)"
            :key="i"
            class="flex justify-between rounded p-2 text-sm theme-transition"
            :style="getHistoryItemStyle(h.correct)"
          >
            <span>{{ h.input }}</span>
            <span>{{ h.correct ? '✓' : '✗' }}</span>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="activeTab === 'ref'"
      class="rounded-xl p-4 theme-transition"
      :style="getCardStyle()"
    >
      <h3
        class="font-bold mb-3 theme-transition"
        :style="{ color: theme.colors.textAccent }"
      >
        盲文速查表
      </h3>
      <div class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-3">
        <div
          v-for="(dots, char) in brailleMap"
          :key="char"
          class="flex flex-col items-center p-2 rounded-lg theme-transition"
          :style="{ background: theme.colors.bgInput }"
        >
          <div
            class="text-xl font-bold theme-transition"
            :style="{ color: theme.colors.textAccent }"
          >
            {{ char }}
          </div>
          <BrailleCell :dots="dots" :size="30" />
          <div
            class="text-xs theme-transition"
            :style="{ color: theme.colors.textMuted }"
          >
            {{ dots.join(',') }}
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-3 flex-wrap">
      <button
        @click="doExport('txt')"
        class="px-4 py-2 rounded self-start text-sm theme-transition"
        :style="getButtonStyle()"
      >
        导出纯文本
      </button>
      <button
        @click="doExport('html')"
        class="px-4 py-2 rounded self-start text-sm theme-transition"
        :style="getSecondaryButtonStyle()"
      >
        导出精美 HTML
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useBrailleStore } from './store/braille'
import { useThemeStore } from './store/theme'
import { BRAILLE_MAP, dotsToUnicode } from './utils/braille'
import BrailleCell from './components/BrailleCell.vue'
import ThemeSwitcher from './components/ThemeSwitcher.vue'

const store = useBrailleStore()
const theme = useThemeStore()
const brailleMap = BRAILLE_MAP

const tabs = [
  { id: 'translate', label: '翻译模式' },
  { id: 'learn', label: '训练模式' },
  { id: 'ref', label: '速查表' },
]
const activeTab = ref('translate')

function getCardStyle() {
  return {
    background: theme.colors.bgCard,
    border: `1px solid ${theme.colors.border}`,
    boxShadow: theme.colors.shadow,
  }
}

function getInputStyle() {
  return {
    background: theme.colors.bgInput,
    color: theme.colors.textPrimary,
    border: `1px solid ${theme.colors.border}`,
  }
}

function getTabStyle(tabId: string) {
  const isActive = activeTab.value === tabId
  return {
    background: isActive ? theme.colors.bgButton : theme.colors.bgCard,
    color: isActive ? theme.colors.textWhite : theme.colors.textSecondary,
    border: `1px solid ${isActive ? theme.colors.bgButton : theme.colors.border}`,
  }
}

function getButtonStyle() {
  return {
    background: theme.colors.bgButton,
    color: theme.colors.textWhite,
    border: `1px solid ${theme.colors.bgButton}`,
  }
}

function getSecondaryButtonStyle() {
  return {
    background: 'transparent',
    color: theme.colors.textAccent,
    border: `1px solid ${theme.colors.bgButton}`,
  }
}

function getDotButtonStyle(d: number) {
  const isActive = store.selectedDots.includes(d)
  return {
    background: isActive ? theme.colors.bgButton : theme.colors.bgCard,
    borderColor: isActive ? theme.colors.bgButtonHover : theme.colors.border,
    color: isActive ? theme.colors.textWhite : theme.colors.textMuted,
    transform: isActive ? 'scale(1.1)' : 'scale(1)',
  }
}

function getHistoryItemStyle(correct: boolean) {
  return {
    background: theme.colors.bgInput,
    borderLeft: `4px solid ${correct ? theme.colors.borderSuccess : theme.colors.borderError}`,
    color: theme.colors.textPrimary,
  }
}

function doExport(format: 'txt' | 'html') {
  if (format === 'txt') {
    const text = store.exportPDF()
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `braille-output-${Date.now()}.txt`
    a.click()
  } else {
    const html = generateHTMLExport()
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `braille-output-${theme.currentThemeId}-${Date.now()}.html`
    a.click()
  }
}

function generateHTMLExport(): string {
  const style = theme.getExportStyle()
  const lines = store.inputText.toUpperCase().split('')
  let content = `
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>盲文翻译结果 - ${theme.currentTheme.name}</title>
      <style>${style}</style>
    </head>
    <body>
      <div class="header">
        <h1>盲文翻译输出</h1>
        <p>主题方案：${theme.currentTheme.icon} ${theme.currentTheme.name}</p>
        <p>导出时间：${new Date().toLocaleString('zh-CN')}</p>
      </div>
      <div class="content">
  `

  for (const ch of lines) {
    if (ch === ' ') {
      content += '<div style="width: 100%; height: 20px;"></div>'
      continue
    }
    const dots = BRAILLE_MAP[ch] || []
    const unicode = dotsToUnicode(dots)
    content += `
      <div class="char-block">
        <div class="char-label">${ch}</div>
        <div class="char-braille">${unicode}</div>
        <div class="char-dots">[${dots.join(',')}]</div>
      </div>
    `
  }

  content += `
      </div>
      <div class="header" style="margin-top: 30px; border-top: 2px solid ${theme.colors.border}; border-bottom: none; padding-top: 20px;">
        <h2>盲文速查表</h2>
      </div>
      <div class="content">
  `

  for (const [char, dots] of Object.entries(BRAILLE_MAP)) {
    const unicode = dotsToUnicode(dots)
    content += `
      <div class="char-block">
        <div class="char-label">${char}</div>
        <div class="char-braille">${unicode}</div>
        <div class="char-dots">[${dots.join(',')}]</div>
      </div>
    `
  }

  content += `
      </div>
    </body>
    </html>
  `

  return content
}

onMounted(() => {
  theme.initTheme()
})
</script>
