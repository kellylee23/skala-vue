<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import UnitToggler from '@/components/UnitToggler.vue'
import { useConfigStore } from '@/stores/configStore'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import elementPlus from 'element-plus'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { ElBacktop } from 'element-plus'

const router = useRouter()
const configStore = useConfigStore()

// 즐겨찾기 드롭다운 열림 여부
const isFavoriteOpen = ref(false)

const goDetail = (cityId) => {
  isFavoriteOpen.value = false
  router.push('/weather/' + cityId)
}

onMounted(() => {
  configStore.loadFromStorage()
})
</script>

<template>
  <div class="app-root" :class="{ dark: configStore.isDark }">
    <header class="navbar">
      <h1>🌤️ 날씨 대시보드</h1>

      <nav>
        <RouterLink to="/">날씨 대시보드</RouterLink>
        <RouterLink to="/about">서비스 소개</RouterLink>
      </nav>

      <div class="favorite-menu">
        <button
          class="fav-trigger"
          :class="{ active: !configStore.hasNoFavorite }"
          @click="isFavoriteOpen = !isFavoriteOpen"
        >
          <FontAwesomeIcon :icon="faStar" />즐겨찾기
          <span v-if="!configStore.hasNoFavorite" class="badge">
            {{ configStore.favoriteCount }}
          </span>
        </button>

        <div v-show="isFavoriteOpen" class="dropdown">
          <p v-if="configStore.hasNoFavorite" class="empty">
            아직 즐겨찾기한 도시가 없습니다.<br />
            카드의 별을 눌러 추가해 보세요.
          </p>

          <template v-else>
            <button
              v-for="city in configStore.favorites"
              :key="city.id"
              class="dropdown-item"
              @click="goDetail(city.id)"
            >
              <span>{{ city.name }}</span>
              <span
                class="remove"
                title="즐겨찾기 해제"
                @click.stop="configStore.toggleFavorite(city)"
              >
                ×
              </span>
            </button>

            <button class="clear-all" @click="configStore.clearFavorites()">전체 해제</button>
          </template>
        </div>
      </div>

      <UnitToggler />
    </header>

    <div v-show="isFavoriteOpen" class="overlay" @click="isFavoriteOpen = false"></div>

    <main class="content">
      <RouterView />
      <ElBacktop :right="30" :bottom="30" />
    </main>
  </div>
</template>

<style scoped>
.app-root {
  --bg: #eaf5ff;
  --card-bg: rgba(255, 255, 255, 0.88);
  --text-main: #10213d;
  --text-sub: #64748b;
  --border: rgba(148, 163, 184, 0.25);
  --brand: #2563eb;
  --brand-deep: #1746b3;
  --surface-shadow: 0 24px 60px rgba(30, 64, 175, 0.12);
  min-height: 100vh;
  background: radial-gradient(circle at 8% 0%, rgba(96,165,250,.3), transparent 28rem), radial-gradient(circle at 92% 12%, rgba(250,204,21,.2), transparent 24rem), linear-gradient(145deg, #f4faff 0%, var(--bg) 48%, #f8fbff 100%);
  color: var(--text-main);
  transition:
    background-color 0.25s ease,
    color 0.25s ease;
}

.app-root.dark {
  --bg: #071426;
  --card-bg: rgba(15, 31, 54, 0.88);
  --text-main: #f3f7ff;
  --text-sub: #a8b8ce;
  --border: rgba(148, 163, 184, 0.2);
  --brand: #60a5fa;
  --brand-deep: #93c5fd;
  --surface-shadow: 0 24px 64px rgba(0,0,0,.32);
  background: radial-gradient(circle at 12% 0%, rgba(37,99,235,.28), transparent 32rem), radial-gradient(circle at 90% 8%, rgba(245,158,11,.12), transparent 24rem), linear-gradient(145deg, #081528, #0b1b31 55%, #071426);
}

.navbar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 28px;
  min-height: 72px;
  padding: 12px clamp(20px, 4vw, 64px);
  border-bottom: 1px solid var(--border);
  background: color-mix(in srgb, var(--card-bg) 82%, transparent);
  box-shadow: 0 8px 30px rgba(30,64,175,.07);
  backdrop-filter: blur(20px) saturate(145%);
}

.navbar h1 {
  font-size: 1.15rem;
  font-weight: 850;
  letter-spacing: -0.04em;
  margin: 0;
  white-space: nowrap;
}

.navbar nav {
  flex: 1;
}

.navbar nav a {
  display: inline-flex;
  align-items: center;
  height: 40px;
  margin-right: 8px;
  padding: 0 13px;
  text-decoration: none;
  font-size: 0.86rem;
  font-weight: 650;
  color: var(--text-sub);
  border-radius: 12px;
}

.navbar nav a:hover { color: var(--brand); background: rgba(37,99,235,.08); }

.navbar nav a.router-link-active {
  font-weight: 700;
  color: var(--brand-deep);
  background: rgba(37,99,235,.1);
}

.favorite-menu {
  position: relative;
}

.fav-trigger {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 7px 13px;
  border: 1px solid var(--border);
  background-color: var(--card-bg);
  color: var(--text-sub);
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}
.fav-trigger:hover { transform: translateY(-1px); border-color: var(--brand); }

.fav-trigger.active {
  color: #f0b429;
  border-color: #f0b429;
}

.badge {
  padding: 1px 7px;
  border-radius: 999px;
  background-color: #f0b429;
  color: #fff;
  font-size: 0.72rem;
}

.dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 30;
  min-width: 230px;
  padding: 9px;
  background-color: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: 0 20px 50px rgba(15,23,42,.2);
  backdrop-filter: blur(20px);
}

.empty {
  margin: 0;
  padding: 14px 10px;
  font-size: 0.78rem;
  color: var(--text-sub);
  text-align: center;
  line-height: 1.6;
}

.dropdown-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 8px 10px;
  border: none;
  background: none;
  color: var(--text-main);
  font-size: 0.85rem;
  text-align: left;
  border-radius: 7px;
  cursor: pointer;
}

.dropdown-item:hover {
  background-color: rgba(53, 116, 212, 0.08);
}

.remove {
  padding: 0 4px;
  color: var(--text-sub);
  font-size: 1rem;
  line-height: 1;
}

.remove:hover {
  color: #e2543e;
}

.clear-all {
  width: 100%;
  margin-top: 4px;
  padding: 7px 0;
  border: none;
  border-top: 1px solid var(--border);
  background: none;
  color: var(--text-sub);
  font-size: 0.76rem;
  cursor: pointer;
}

.clear-all:hover {
  color: #e2543e;
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 10;
}

.content {
  padding: clamp(26px, 4vw, 56px) clamp(16px, 4vw, 56px) 64px;
}

@media (max-width: 640px) {
  .navbar {
    flex-wrap: wrap;
    gap: 12px;
  }
  .navbar h1 {
    font-size: 0.95rem;
  }
  .navbar nav { order: 3; flex-basis: 100%; overflow-x: auto; white-space: nowrap; }
  .content { padding: 24px 12px 48px; }
}
</style>
    padding: 12px 16px;
