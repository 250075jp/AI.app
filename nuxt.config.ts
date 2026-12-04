// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    // サーバー専用（public には絶対に置かない）
    // 実行時に NUXT_GEMINI_API_KEY / NUXT_GEMINI_MODEL / NUXT_DATABASE_URL で自動上書きされる
    geminiApiKey: '',
    geminiModel: 'gemini-3.5-flash-lite',
    databaseUrl: 'file:./data/app.db',
  },
})
