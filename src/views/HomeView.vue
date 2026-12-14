<template>
  <div class="home">
    <section id="home" class="hero">
      <div class="container">
        <div class="avatar">DC</div>
        <h1>
          <a href="https://github.com/dreams-cauc" target="_blank" rel="noopener noreferrer">
            dreams-cauc
          </a>
        </h1>
        <p class="tagline">欢迎来到 dreams-cauc 的主页</p>
        <p class="bio">一位编程爱好者，希望我的内容能对您有所帮助。</p>
        <ul class="skills">
          <li>Python</li>
          <li>MATLAB</li>
          <li>JavaScript</li>
          <li>TypeScript</li>
          <li>Vue</li>
          <li>LaTeX</li>
        </ul>
      </div>
      <div class="cta">
        <p><span class="dot"></span>更多内容敬请期待！</p>
      </div>
    </section>

    <section id="about" class="section">
      <div class="container">
        <h2>关于</h2>
        <p>
          如果您在使用过程中有任何问题或建议，欢迎随时
          <a
            href="https://github.com/dreams-cauc/dreams-cauc.github.io/issues/new"
            target="_blank"
            rel="noopener"
            >提出问题</a
          >。
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 1.25rem;
}

.hero {
  padding: 6rem 0 5rem;
  text-align: center;
}

.avatar {
  width: 108px;
  height: 108px;
  margin: 0 auto 1.75rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.25rem;
  font-weight: 700;
  color: #fff;
  background-color: var(--color-primary);
}

.hero h1 {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 6vw, 3.25rem);
  font-weight: 700;
  letter-spacing: 1px;
}

.hero h1 a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s;
}

.hero h1 a:hover {
  color: var(--color-primary);
}

.tagline {
  margin: 0 0 0.75rem;
  font-size: 1.25rem;
  color: var(--color-text);
}

.bio {
  margin: 0 auto 2rem;
  max-width: 620px;
  color: var(--color-muted);
  line-height: 1.7;
}

.skills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.skills li {
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-text);
  font-size: 0.9rem;
  transition: transform 0.2s ease;
  will-change: transform;
}

.skills li:hover {
  transform: translateY(-6px);
  color: var(--color-primary);
}

.cta {
  margin-top: 2.5rem;
}

.cta p {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0;
  padding: 0.55rem 1.15rem;
  border-radius: 999px;
  background-color: var(--color-surface);
  color: var(--color-muted);
  font-size: 0.92rem;
  letter-spacing: 0.5px;
}

.dot {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--color-primary);
}

.dot::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-color: var(--color-primary);
  animation: ripple 1.6s ease-out infinite;
}

@keyframes ripple {
  0% {
    transform: scale(1);
    opacity: 0.5;
  }
  100% {
    transform: scale(2.4);
    opacity: 0;
  }
}

.section {
  padding: 4rem 0;
  background-color: var(--color-surface);
}

.section h2 {
  margin: 0 0 1rem;
  font-size: 1.75rem;
  text-align: center;
}

.section p {
  margin: 0 auto;
  color: var(--color-muted);
  font-size: 1.05rem;
  line-height: 1.7;
  max-width: 42rem;
  text-align: center;
}

.section a {
  color: var(--color-primary);
  font-weight: 500;
  text-decoration: none;
  border-bottom: 1px solid var(--color-primary);
  transition: opacity 0.2s;
}

.section a:hover {
  opacity: 0.75;
}
</style>
