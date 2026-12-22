<template>
<header><span class="logo">↗</span><h1>go-to</h1><span>Playground</span><small class="end">Local · Codex CLI</small></header>
<main>
<div class="label">UI DESIGN CONSULTATION</div>
<p>誰が、どんな場面で、何をしたいですか？ UX とアクセシビリティの観点から提案します。</p>
<form @submit.prevent="submit">
<textarea ref="input" v-model="question" :readonly="!!busy" aria-label="相談内容" required maxlength="3000" placeholder="例：スマホの予約フォームで、空いている時間帯を 6 つの候補から選んでもらいたいです。どんな UI が適していますか？"></textarea>
<div class="row"><small id="count">{{ question.length }} / 3000</small><button class="end" id="submit">{{ busy ? '中止する' : '相談する　↑' }}</button></div>
</form>
<footer>入力内容は Codex を通じて OpenAI に送信されます。個人情報や機密情報は含めないでください。</footer>
<article v-show="answer" ref="panel"><div class="row"><h2>go-to の回答</h2><button class="end" v-if="success" id="copy" @click="copyAnswer">{{ copyLabel }}</button></div><div id="answer" role="status">{{ answer }}</div></article>
<h2>相談例から試す</h2>
<section>
  <button v-for="example in examples" :key="example.title" :disabled="!!busy"
          @click="selectExample(example.text)">
    <i aria-hidden="true">{{ example.icon }}</i>
    <strong>{{ example.title }}</strong>
    <span>{{ example.text }}</span>
  </button>
</section>
</main>
</template>

<script setup>
import { nextTick, ref, shallowRef } from 'vue'

const input = ref(null)
const panel = ref(null)
const question = ref('')
const answer = ref('')
const success = ref(false)
const copyLabel = ref('コピー')
const busy = shallowRef(null)

const examples = [
  {
    "icon": "◉",
    "title": "コンポーネント選定",
    "text": "配送方法が 3 種類あるとき、ラジオボタンとセレクトのどちらがいい？"
  },
  {
    "icon": "✓",
    "title": "必要性の検討",
    "text": "会員登録時にメールアドレスの確認用入力欄は必要？"
  },
  {
    "icon": "◎",
    "title": "UI レビュー",
    "text": "入力エラーを赤枠だけで示しています。どこを改善すべき？"
  }
]

function selectExample(text) {
  question.value = text
  input.value.focus()
}

async function copyAnswer() {
  try {
    await navigator.clipboard.writeText(answer.value)
    copyLabel.value = 'コピー済み'
  } catch {
    copyLabel.value = '手動でコピーしてください'
  }
}

async function submit() {
  if (busy.value) return busy.value.abort()
  if (!question.value.trim()) return input.value.focus()

  const controller = new AbortController()
  busy.value = controller
  success.value = false
  copyLabel.value = 'コピー'
  answer.value = '関連する資料を確認しています…'
  await nextTick()
  panel.value.scrollIntoView({ block: 'nearest' })

  try {
    const response = await fetch('/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: question.value }),
      signal: controller.signal,
    })
    answer.value = await response.text()
    success.value = response.ok
  } catch {
    answer.value = controller.signal.aborted
      ? '相談を中止しました。'
      : 'サーバーに接続できません。'
  } finally {
    busy.value = null
  }
}
</script>
