<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { repositories } from '@/data/repositories'
import { renderMarkdown } from '@/utils/markdown'
import RepoJumpDialog from '@/components/RepoJumpDialog.vue'

const route = useRoute()
const router = useRouter()

const repo = computed(() => repositories.find((r) => r.id === route.params.id))

const index = computed(() => repositories.findIndex((r) => r.id === route.params.id))
const prevRepo = computed(() => (index.value > 0 ? repositories[index.value - 1] : null))
const nextRepo = computed(() =>
  index.value < repositories.length - 1 ? repositories[index.value + 1] : null,
)

const toastVisible = ref(false)
const toastMessage = ref('')
let toastTimer = null
function showToast(msg) {
  toastMessage.value = msg
  toastVisible.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastVisible.value = false
  }, 2000)
}

function goPrev() {
  if (!prevRepo.value) {
    showToast('已经是第一个仓库')
    return
  }
  router.push(`/repos/${prevRepo.value.id}`)
}

function goNext() {
  if (!nextRepo.value) {
    showToast('已经是最后一个仓库')
    return
  }
  router.push(`/repos/${nextRepo.value.id}`)
}

// default tab is releases
const activeTab = ref('releases')
const expandedRelease = ref(null)
watch(
  () => route.params.id,
  () => {
    activeTab.value = 'releases'
    expandedRelease.value = null
  },
)

function toggleRelease(version) {
  expandedRelease.value = expandedRelease.value === version ? null : version
}

const usageHtml = computed(() =>
  repo.value?.usageMarkdown ? renderMarkdown(repo.value.usageMarkdown) : '',
)

const repoJumpDialog = ref()

function checkAndJump(targetUrl, confirmText, stopText) {
  repoJumpDialog.value?.open({
    targetUrl,
    confirmText,
    stopText,
    detectUrl: repo.value?.repoUrl || targetUrl,
  })
}
</script>

<template>
  <div class="repo-detail">
    <div class="container">
      <div class="repo-header">
        <RouterLink class="back-link" to="/repos">← 返回仓库列表</RouterLink>
        <div class="repo-nav">
          <button
            class="nav-btn"
            type="button"
            :title="prevRepo?.name"
            :class="{ disabled: !prevRepo }"
            @click="goPrev"
          >
            上一仓库
          </button>
          <button
            class="nav-btn"
            type="button"
            :title="nextRepo?.name"
            :class="{ disabled: !nextRepo }"
            @click="goNext"
          >
            下一仓库
          </button>
        </div>
      </div>

      <template v-if="repo">
        <h1 class="detail-title">{{ repo.name }}</h1>
        <div class="detail-inner">
          <div class="detail-image">
            <img :src="repo.image" :alt="repo.name" />
          </div>
          <div class="detail-content">
            <p class="detail-desc">{{ repo.description }}</p>
            <div class="detail-actions">
              <a
                v-if="repo.downloadUrl"
                class="release-btn"
                :href="repo.downloadUrl"
                rel="noopener noreferrer"
              >
                Windows 版下载
              </a>
              <a
                v-if="repo.quicklyDownloadUrl"
                class="release-btn"
                :href="repo.quicklyDownloadUrl"
                rel="noopener noreferrer"
              >
                Windows 版快速下载
              </a>
              <button
                v-if="repo.pagesUrl"
                class="repo-btn repo-btn-primary"
                type="button"
                @click="
                  checkAndJump(
                    repo.pagesUrl,
                    `确定打开${repo.name}在线体验吗？`,
                    '该网页由于部分原因暂时停止服务，给您带来不便敬请谅解。',
                  )
                "
              >
                在线体验
              </button>
              <button
                v-if="repo.repoUrl"
                class="repo-btn"
                type="button"
                @click="
                  checkAndJump(
                    repo.repoUrl,
                    `确定跳转${repo.name}仓库吗？`,
                    '抱歉，当前仓库尚未开源',
                  )
                "
              >
                前往仓库
              </button>
            </div>
          </div>
        </div>

        <div v-if="repo.gallery?.length" class="gallery">
          <h2 class="gallery-title">项目预览</h2>
          <div class="gallery-grid">
            <div v-for="(img, i) in repo.gallery" :key="i" class="gallery-item">
              <img :src="img" :alt="`${repo.name} 预览图 ${i + 1}`" />
            </div>
          </div>
        </div>

        <div class="repo-bottom">
          <div
            v-if="repo.type === 'desktop-app' && (repo.releases?.length || repo.usageMarkdown)"
            class="repo-tabs"
          >
            <div class="tab-bar">
              <button
                class="tab-btn"
                type="button"
                :class="{ active: activeTab === 'releases' }"
                @click="activeTab = 'releases'"
              >
                历史版本
              </button>
              <button
                class="tab-btn"
                type="button"
                :class="{ active: activeTab === 'usage' }"
                @click="activeTab = 'usage'"
              >
                使用说明
              </button>
            </div>
            <div class="tab-content">
              <div v-if="activeTab === 'releases'" class="releases-list">
                <div v-for="release in repo.releases" :key="release.version" class="release-item">
                  <div class="release-row">
                    <button
                      class="release-toggle"
                      type="button"
                      :aria-expanded="expandedRelease === release.version"
                      @click="toggleRelease(release.version)"
                    >
                      <span
                        class="release-arrow"
                        :class="{ open: expandedRelease === release.version }"
                        aria-hidden="true"
                        >▾</span
                      >
                      <span class="release-version">{{ release.version }}</span>
                      <span class="release-date">{{ release.date }}</span>
                    </button>
                    <a
                      v-if="release.url"
                      class="release-download"
                      :href="release.url"
                      rel="noopener noreferrer"
                      >下载</a
                    >
                  </div>
                  <transition name="release-collapse">
                    <div v-if="expandedRelease === release.version" class="release-notes-wrap">
                      <p class="release-notes">{{ release.notes }}</p>
                    </div>
                  </transition>
                </div>
              </div>
              <div v-else class="usage-content" v-html="usageHtml"></div>
            </div>
          </div>
        </div>
      </template>

      <div v-else class="empty">
        <p>未找到该仓库。</p>
        <RouterLink to="/repos">返回仓库列表</RouterLink>
      </div>
    </div>

    <Teleport to="body">
      <transition name="toast">
        <div v-if="toastVisible" class="toast">{{ toastMessage }}</div>
      </transition>
    </Teleport>

    <RepoJumpDialog ref="repoJumpDialog" />
  </div>
</template>

<style scoped>
.repo-detail {
  padding: 2rem 0 4rem;
}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 1.25rem;
}

.repo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.back-link {
  display: inline-block;
  color: var(--color-muted);
  transition: color 0.2s;
}

.back-link:hover {
  color: var(--color-primary);
}

.detail-title {
  margin: 0 0 2rem;
  font-size: 2.25rem;
  text-align: center;
}

.detail-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: center;
}

.detail-image {
  overflow: hidden;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
}

.detail-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.detail-desc {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.8;
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
}

.release-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  background-color: var(--color-primary);
  color: #fff;
  font-weight: 600;
  transition: background-color 0.2s;
}

.release-btn:hover {
  background-color: var(--color-primary-hover);
}

.repo-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text);
  font-weight: 600;
  transition:
    border-color 0.2s,
    color 0.2s;
}

.repo-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.repo-btn-primary {
  border-color: var(--color-primary);
  background-color: var(--color-primary);
  color: #fff;
}

.repo-btn-primary:hover {
  border-color: var(--color-primary-hover);
  background-color: var(--color-primary-hover);
  color: #fff;
}

.gallery {
  margin-top: 3rem;
}

.gallery-title {
  margin: 0 0 1.5rem;
  font-size: 1.5rem;
  text-align: center;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 360px));
  justify-content: center;
  gap: 1.25rem;
}

.gallery-item {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
}

.gallery-item img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.repo-bottom {
  margin-top: 3rem;
}

.repo-nav {
  display: flex;
  gap: 1.5rem;
}

.nav-btn {
  border: none;
  background: transparent;
  padding: 0;
  color: var(--color-muted);
  font-size: 1rem;
  transition: color 0.2s;
}

.nav-btn:hover {
  color: var(--color-primary);
}

.nav-btn.disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.nav-btn.disabled:hover {
  color: var(--color-muted);
}

.repo-tabs {
  margin-top: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  overflow: hidden;
}

.tab-bar {
  display: flex;
  border-bottom: 1px solid var(--color-border);
}

.tab-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--color-muted);
  font-weight: 600;
  transition:
    color 0.2s,
    border-color 0.2s;
}

.tab-btn.active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}

.tab-content {
  padding: 1.5rem;
  max-height: 420px;
  overflow-y: auto;
}

.releases-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.release-item {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-bg);
  overflow: hidden;
}

.release-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.release-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex: 1;
  min-width: 0;
  padding: 0.75rem 1rem;
  border: none;
  background: none;
  cursor: pointer;
  text-align: left;
}

.release-arrow {
  flex-shrink: 0;
  color: var(--color-muted);
  font-size: 0.8rem;
  transform: rotate(-90deg);
  transition: transform 0.2s;
}

.release-arrow.open {
  transform: rotate(0);
}

.release-version {
  font-weight: 700;
  color: var(--color-primary);
}

.release-date {
  color: var(--color-muted);
  font-size: 0.85rem;
}

.release-download {
  flex-shrink: 0;
  margin-right: 1rem;
  color: var(--color-muted);
  font-weight: 600;
  font-size: 0.9rem;
  transition: color 0.2s;
}

.release-download:hover {
  color: var(--color-primary);
}

.release-notes-wrap {
  padding: 0 1rem 0.75rem;
}

.release-notes {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.6;
  font-size: 0.9rem;
}

.release-collapse-enter-active,
.release-collapse-leave-active {
  transition: opacity 0.2s;
}

.release-collapse-enter-from,
.release-collapse-leave-to {
  opacity: 0;
}

.usage-content {
  color: var(--color-text);
  line-height: 1.8;
}

.usage-content :deep(h2) {
  margin: 1.25rem 0 0.5rem;
  font-size: 1.25rem;
}

.usage-content :deep(h2:first-child) {
  margin-top: 0;
}

.usage-content :deep(h3),
.usage-content :deep(h4) {
  margin: 1rem 0 0.5rem;
  font-size: 1.1rem;
}

.usage-content :deep(p) {
  margin: 0.5rem 0;
}

.usage-content :deep(ul),
.usage-content :deep(ol) {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
}

.usage-content :deep(li) {
  margin: 0.25rem 0;
}

.usage-content :deep(pre) {
  margin: 0.75rem 0;
  padding: 1rem;
  border-radius: 6px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  overflow-x: auto;
}

.usage-content :deep(code) {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 0.9em;
}

.usage-content :deep(pre code) {
  padding: 0;
  background: none;
}

.usage-content :deep(p code),
.usage-content :deep(li code) {
  padding: 0.1em 0.4em;
  border-radius: 4px;
  background: var(--color-surface);
}

.usage-content :deep(strong) {
  font-weight: 700;
}

.usage-content :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  margin: 0.75rem 0;
}

.usage-content :deep(table) {
  display: block;
  width: max-content;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
  margin: 0.75rem 0;
  font-size: 0.9rem;
}

.usage-content :deep(th),
.usage-content :deep(td) {
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--color-border);
  text-align: left;
  white-space: nowrap;
}

.usage-content :deep(th) {
  background: var(--color-surface);
  font-weight: 600;
}

.usage-content :deep(blockquote) {
  margin: 0.75rem 0;
  padding: 0.5rem 1rem;
  border-left: 3px solid var(--color-primary);
  background: var(--color-surface);
  color: var(--color-muted);
}

.usage-content :deep(blockquote p) {
  margin: 0;
}

.toast {
  position: fixed;
  top: calc(var(--header-height) + 1rem);
  left: 50%;
  transform: translateX(-50%);
  padding: 0.6rem 1.25rem;
  border-radius: 6px;
  background: var(--color-text);
  color: var(--color-bg);
  font-size: 0.9rem;
  z-index: 1100;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-8px);
}

.empty {
  padding: 4rem 0;
  text-align: center;
  color: var(--color-muted);
}

.empty a {
  color: var(--color-primary);
}

@media (max-width: 1023px) {
  .detail-inner {
    grid-template-columns: 1fr;
  }
}
</style>
