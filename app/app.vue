<script setup lang="ts">
const languages = [
  { code: 'en', label: 'English' },
  { code: 'zh', label: '中文（简体）' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'ko', label: '한국어' },
  { code: 'ja', label: '日本語' },
]

const text = ref('')
const lang = ref('en')
const result = ref('')
const cached = ref(false)
const loading = ref(false)
const error = ref('')

async function onTranslate() {
  loading.value = true
  error.value = ''
  result.value = ''
  try {
    const res = await $fetch<{ translation: string, cached: boolean }>('/api/translate', {
      method: 'POST',
      body: { text: text.value, lang: lang.value },
    })
    result.value = res.translation
    cached.value = res.cached
  }
  catch (e: any) {
    error.value = e?.data?.message || e?.data?.statusMessage || '翻訳に失敗しました'
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="wrap">
    <h1>かんたん翻訳</h1>
    <textarea v-model="text" rows="6" maxlength="2000" placeholder="翻訳したい文章を入力" />
    <div class="row">
      <select v-model="lang">
        <option v-for="l in languages" :key="l.code" :value="l.code">{{ l.label }}</option>
      </select>
      <button :disabled="loading || !text.trim()" @click="onTranslate">
        {{ loading ? '翻訳中…' : '翻訳する' }}
      </button>
    </div>
    <p v-if="error" class="error">{{ error }}</p>
    <section v-if="result" class="result">
      <p>{{ result }}</p>
      <small>{{ cached ? 'キャッシュから表示' : 'AIで翻訳' }}</small>
    </section>
  </main>
</template>

<style>
body { font-family: system-ui, sans-serif; margin: 0; background: #f6f7f9; color: #222; }
.wrap { max-width: 640px; margin: 0 auto; padding: 24px 16px; display: grid; gap: 12px; }
textarea, select, button { font: inherit; padding: 10px; border: 1px solid #ccd; border-radius: 8px; }
textarea { width: 100%; box-sizing: border-box; resize: vertical; }
.row { display: flex; gap: 8px; }
button { background: #2a5bd7; color: #fff; border: none; cursor: pointer; }
button:disabled { opacity: .5; cursor: default; }
.result { background: #fff; border-radius: 8px; padding: 12px 16px; white-space: pre-wrap; }
.result small { color: #667; }
.error { color: #c0392b; }
</style>
