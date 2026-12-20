<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const menuOpen = ref(false)
const activeSection = ref('home')

const isHomeActive = computed(() => route.path === '/' && activeSection.value === 'home')
const isReposActive = computed(() => route.path.startsWith('/repos'))
const isAboutActive = computed(() => route.path === '/' && activeSection.value === 'about')

function closeMenu() {
  menuOpen.value = false
}

function goHome() {
  closeMenu()
  activeSection.value = 'home'
  if (route.path === '/' && !route.query.section) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    router.push('/')
  }
}

function goAbout() {
  closeMenu()
  activeSection.value = 'about'
  if (route.path === '/' && route.query.section === 'about') {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  } else {
    router.push({ path: '/', query: { section: 'about' } })
  }
}
</script>

<template>
  <header class="app-header">
    <div class="header-inner">
      <RouterLink class="brand" to="/" @click.prevent="goHome">dreams-cauc</RouterLink>

      <button
        class="menu-toggle"
        :class="{ open: menuOpen }"
        aria-label="打开菜单"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav class="nav" :class="{ open: menuOpen }">
        <RouterLink to="/" :class="{ active: isHomeActive }" @click.prevent="goHome"
          >首页</RouterLink
        >
        <RouterLink to="/repos" :class="{ active: isReposActive }" @click="closeMenu"
          >仓库</RouterLink
        >
        <a href="#" :class="{ active: isAboutActive }" @click.prevent="goAbout">关于</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.header-inner {
  max-width: var(--max-width);
  height: var(--header-height);
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
}

.nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.nav a {
  padding: 0.5rem 0.9rem;
  border: none;
  background: none;
  font-size: 0.95rem;
  color: var(--color-text);
  border-radius: 6px;
  transition:
    color 0.2s,
    background-color 0.2s;
}

.nav a:hover {
  background-color: var(--color-surface);
}

.nav a.active {
  color: var(--color-primary);
  font-weight: 600;
}

.nav a:last-child {
  padding-right: 0;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 8px;
  border: none;
  background: none;
}

.menu-toggle span {
  display: block;
  height: 2px;
  width: 100%;
  background-color: var(--color-text);
  border-radius: 2px;
  transition:
    transform 0.25s,
    opacity 0.25s;
}

@media (max-width: 767px) {
  .menu-toggle {
    display: flex;
  }

  .nav {
    position: absolute;
    top: var(--header-height);
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    background-color: var(--color-bg);
    border-bottom: 1px solid var(--color-border);
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.25s ease;
  }

  .nav.open {
    max-height: 300px;
  }

  .nav a {
    padding: 0.9rem 1.25rem;
    text-align: left;
    border-radius: 0;
  }
}
</style>
