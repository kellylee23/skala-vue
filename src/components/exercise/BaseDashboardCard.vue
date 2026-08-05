<script setup></script>

<template>
  <section class="dashboard-card">
    <div class="dashboard-header">
      <div>
        <h2>{{ title }}</h2>
        <p>{{ description }}</p>
      </div>
    </div>

    <div class="dashboard-content">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.dashboard-card {
  position: relative;
  overflow: hidden;
  width: min(100%, 1280px);
  margin: 0 auto;
  padding: clamp(22px, 3vw, 34px);
  background: var(--card-bg, rgba(255, 255, 255, 0.88));
  border: 1px solid var(--border, rgba(148, 163, 184, 0.22));
  border-radius: 20px;
  box-shadow: var(--surface-shadow, 0 24px 60px rgba(30, 64, 175, 0.12));
  backdrop-filter: blur(18px) saturate(125%);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}
.dashboard-card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 3px;
  background: linear-gradient(90deg, #4978de, #50b0da 50%, #eec355);
}
.dashboard-card:hover {
  box-shadow: 0 30px 70px rgba(30, 64, 175, 0.16);
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.dashboard-header h2 {
  margin: 0;
  color: var(--text-main, #1f1f1f);
  font-size: 24px;
  font-weight: 800;
}

.dashboard-header p {
  margin: 7px 0 0;
  color: var(--text-sub, #3e3e3e);
  font-size: 14px;
}

.dashboard-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

@media (max-width: 640px) {
  .dashboard-card {
    padding: 20px;
    border-radius: 18px;
  }
}
</style>
