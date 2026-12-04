// FE動作確認用の仮API（BEの実装ができたら置き換える）
export default defineEventHandler(async (event) => {
  const { text, lang } = await readBody<{ text: string, lang: string }>(event)
  await new Promise(r => setTimeout(r, 500))
  return { translation: `[${lang}] ${text}（仮の翻訳）`, cached: false }
})
