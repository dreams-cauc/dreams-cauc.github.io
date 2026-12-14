<script setup>
import { repositories } from '@/data/repositories'
</script>

<template>
  <div class="repos-list">
    <div class="container">
      <h1 class="page-title">仓库</h1>
      <div class="repo-list">
        <RouterLink
          v-for="repo in repositories"
          :key="repo.id"
          class="repo-card"
          :to="`/repos/${repo.id}`"
        >
          <div class="card-image">
            <img :src="repo.image" :alt="repo.name" />
          </div>
          <div class="card-body">
            <h2 class="card-name">{{ repo.name }}</h2>
            <p class="card-desc">{{ repo.description }}</p>
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.repos-list {
  padding: 3rem 0 4rem;
}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 1.25rem;
}

.page-title {
  margin: 0 0 2rem;
  font-size: 2rem;
}

.repo-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.repo-card {
  display: flex;
  gap: 1.5rem;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background-color: var(--color-surface);
  color: var(--color-text);
  transition:
    border-color 0.2s,
    transform 0.2s;
}

.repo-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
}

.card-image {
  flex: 0 0 180px;
  height: 120px;
  overflow: hidden;
  border-radius: 8px;
  background-color: var(--color-bg);
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-body {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.5rem;
}

.card-name {
  margin: 0;
  font-size: 1.25rem;
}

.card-desc {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.6;
}

@media (max-width: 640px) {
  .repo-card {
    flex-direction: column;
    gap: 1rem;
  }

  .card-image {
    flex: none;
    height: 180px;
  }
}
</style>
