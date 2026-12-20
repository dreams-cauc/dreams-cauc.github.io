<script setup>
import { ref, computed } from 'vue'

const visible = ref(false)
const state = ref('loading')
const message = ref('')
const stopMessage = ref('该网页由于部分原因暂时停止服务，给您带来不便敬请谅解。')
const isStopState = computed(() => state.value === 'stop' || state.value === 'rateLimited')
let pendingUrl = ''

function parseGitHubRepo(url) {
  const match = url.match(/github\.com\/([^/]+)\/([^/?#]+)/)
  if (!match) return ''
  return `${match[1]}/${match[2].replace(/\.git$/, '')}`
}

async function checkRepo(ownerRepo, signal) {
  const res = await fetch(`https://api.github.com/repos/${ownerRepo}`, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  })
  if (res.ok) return 'public'
  if (res.status === 404) return 'notFound'
  if (res.status === 403 || res.status === 429) return 'rateLimited'
  return 'error'
}

function close() {
  visible.value = false
}

function confirmJump() {
  window.open(pendingUrl, '_blank', 'noopener,noreferrer')
  close()
}

async function open({ targetUrl, confirmText, detectUrl = targetUrl, stopText }) {
  pendingUrl = targetUrl
  message.value = confirmText
  if (stopText) stopMessage.value = stopText
  state.value = 'loading'
  visible.value = true

  const ownerRepo = parseGitHubRepo(detectUrl)
  if (!ownerRepo) {
    state.value = 'confirm'
    return
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 5000)

  try {
    const status = await checkRepo(ownerRepo, controller.signal)
    clearTimeout(timer)
    if (status === 'public') state.value = 'confirm'
    else if (status === 'rateLimited') state.value = 'rateLimited'
    else state.value = 'stop'
  } catch {
    clearTimeout(timer)
    state.value = 'stop'
  }
}

defineExpose({ open })
</script>

<template>
  <Teleport to="body">
    <div v-if="visible" class="modal-mask" @click.self="close">
      <div class="modal-box">
        <div class="modal-text" :class="{ 'is-stop': isStopState }">
          <svg v-if="isStopState" class="modal-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" />
            <path d="M12 7v6" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            <circle cx="12" cy="16.5" r="1.2" fill="currentColor" />
          </svg>
          <template v-if="state === 'loading'">正在检测链接状态...</template>
          <template v-else-if="state === 'confirm'">{{ message }}</template>
          <template v-else-if="state === 'rateLimited'">检测请求过于频繁，请稍后再试。</template>
          <template v-else>{{ stopMessage }}</template>
        </div>
        <div v-if="state !== 'loading'" class="modal-btn-group">
          <template v-if="state === 'confirm'">
            <button class="modal-btn btn-ok" type="button" @click="confirmJump">是</button>
            <button class="modal-btn btn-cancel" type="button" @click="close">否</button>
          </template>
          <template v-else>
            <button class="modal-btn btn-cancel" type="button" @click="close">关闭</button>
          </template>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-mask {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

.modal-box {
  width: min(360px, calc(100vw - 2rem));
  padding: 1.75rem 1.5rem;
  border-radius: 10px;
  background-color: var(--color-bg);
  color: var(--color-text);
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.modal-text {
  line-height: 1.7;
}

.modal-text.is-stop {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  text-align: left;
}

.modal-icon {
  flex-shrink: 0;
  width: 1.3rem;
  height: 1.3rem;
  margin-top: 0.15rem;
  color: #e6a23c;
}

.modal-btn-group {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  margin-top: 1.25rem;
}

.modal-btn {
  padding: 0.5rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
}

.btn-ok {
  background-color: var(--color-primary);
  color: #fff;
}

.btn-ok:hover {
  background-color: var(--color-primary-hover);
}

.btn-cancel {
  background-color: var(--color-border);
  color: var(--color-text);
}

.btn-cancel:hover {
  background-color: var(--color-muted);
  color: #fff;
}
</style>
