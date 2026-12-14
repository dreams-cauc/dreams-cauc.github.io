<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { repositories } from '@/data/repositories'

const route = useRoute()
const repo = computed(() => repositories.find((r) => r.id === route.params.id))
</script>

<template>
  <div class="repo-detail">
    <div class="container">
      <RouterLink class="back-link" to="/repos">← 返回仓库列表</RouterLink>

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
              <a
                v-if="repo.repoUrl"
                class="repo-btn"
                :href="repo.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                前往仓库
              </a>
            </div>
          </div>
        </div>
      </template>

      <div v-else class="empty">
        <p>未找到该仓库。</p>
        <RouterLink to="/repos">返回仓库列表</RouterLink>
      </div>
    </div>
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

.back-link {
  display: inline-block;
  margin-bottom: 1.5rem;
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
