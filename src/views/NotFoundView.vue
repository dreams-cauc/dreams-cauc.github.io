<template>
  <div class="not-found">
    <h1 class="code">404</h1>
    <p class="message">抱歉，您访问的页面不存在</p>
    <RouterLink class="home-link" to="/#home">返回首页</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  height: 100%;
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.25rem;
  text-align: center;
}

.code {
  margin: 0 0 0.75rem;
  font-size: clamp(4rem, 12vw, 7rem);
  font-weight: 700;
  line-height: 1;
  color: var(--color-primary);
}

.message {
  margin: 0 0 2rem;
  color: var(--color-muted);
  font-size: 1.1rem;
}

.home-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  background-color: var(--color-primary);
  color: #fff;
  font-weight: 600;
  transition: background-color 0.2s;
}

.home-link:hover {
  background-color: var(--color-primary-hover);
}
</style>
