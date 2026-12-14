<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <p>
      © {{ year }}
      <a href="https://github.com/dreams-cauc" target="_blank" rel="noopener noreferrer"
        >dreams-cauc</a
      >
      · 感谢
      <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
      提供技术支持
    </p>
  </footer>
</template>

<style scoped>
.app-footer {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: var(--footer-height);
  padding: 0.5rem 1.25rem;
  border-top: 1px solid var(--color-border);
  background-color: var(--color-surface);
}

.app-footer p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-muted);
}

.app-footer a {
  color: var(--color-primary);
}
</style>
