<script setup>
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faFire,
  faSnowflake,
  faSun,
  faCloudRain,
  faCloud,
  faCircleQuestion,
  faStar,
} from '@fortawesome/free-solid-svg-icons'
import { useConfigStore } from '@/stores/configStore'

const props = defineProps({
  weather: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['select-card', 'click-detail'])

const statusIconMap = {
  맑음: faSun,
  비: faCloudRain,
  구름: faCloud,
}

const configStore = useConfigStore()

const displayTemp = computed(() => configStore.convertTemp(props.weather.temp))

const isFavorite = computed(() => configStore.favoriteIds.includes(props.weather.id))

const handleCardClick = () => {
  emit('select-card', props.weather)
}
const handleDetailClick = () => {
  emit('click-detail', props.weather)
}
</script>

<template>
  <div
    class="weather-card"
    :class="[weather.temp >= 25 ? 'is-hot' : 'is-cool', { 'is-favorite': isFavorite }]"
    @click="handleCardClick"
  >
    <p class="city-name">
      <span class="name-text">
        {{ weather.name }}

        <span class="status">
          <FontAwesomeIcon :icon="statusIconMap[weather.status] ?? faCircleQuestion" />
          {{ weather.status }}
        </span>
      </span>

      <button
        type="button"
        class="fav-btn"
        :class="{ active: isFavorite }"
        :title="isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'"
        @click.stop="configStore.toggleFavorite(weather)"
      >
        <FontAwesomeIcon :icon="faStar" />
      </button>
    </p>

    <p class="temp">
      <strong>{{ displayTemp }}</strong>
      {{ configStore.unitSymbol }}
    </p>

    <div v-if="weather.temp >= 25" class="badge hot">
      <FontAwesomeIcon :icon="faFire" />
      더움(25도 이상)
    </div>

    <div v-else class="badge cool">
      <FontAwesomeIcon :icon="faSnowflake" />
      선선함(25도 미만)
    </div>

    <button type="button" class="detail-btn" @click.stop="handleDetailClick">상세보기</button>
  </div>
</template>

<style scoped>
.weather-card {
  position: relative;
  overflow: hidden;
  min-height: 218px;
  padding: 19px;
  background: var(--card-bg, #fff);
  border: 1px solid var(--border, #dde6ef);
  border-radius: 21px;
  box-shadow: 0 10px 26px rgba(30, 64, 175, 0.08);
  cursor: pointer;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}
.weather-card::before {
  content: '';
  position: absolute;
  width: 120px;
  height: 120px;
  right: -55px;
  top: -55px;
  border-radius: 50%;
  opacity: 0.18;
  pointer-events: none;
}

.weather-card.is-hot {
  background: linear-gradient(145deg, var(--card-bg, #fff) 48%, rgba(255, 237, 213, 0.72));
  border-color: rgba(249, 115, 22, 0.24);
}
.weather-card.is-cool {
  background: linear-gradient(145deg, var(--card-bg, #fff) 48%, rgba(219, 234, 254, 0.72));
  border-color: rgba(37, 99, 235, 0.2);
}
.weather-card.is-hot::before {
  background: #eec355;
}
.weather-card.is-cool::before {
  background: #50b0da;
}

.weather-card.is-favorite {
  border-color: #f0b429;
  box-shadow: 0 12px 32px rgba(240, 180, 41, 0.2);
}

.weather-card:hover {
  transform: translateY(-7px) scale(1.015);
  box-shadow: 0 24px 42px rgba(30, 64, 175, 0.17);
}

.weather-card p {
  margin: 4px 0;
  letter-spacing: -0.01em;
}

.city-name {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 6px;
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--text-main, #1f1f1f);
}

.name-text {
  min-width: 0;
}

.status {
  display: block;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--text-sub, #e9e9e9);
  margin-top: 5px;
}

.status svg {
  color: #4978de;
  margin-right: 2px;
}

.fav-btn {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  background: rgba(148, 163, 184, 0.1);
  color: #c9d6e4;
  border-radius: 10px;
  font-size: 0.9rem;
  line-height: 1;
  cursor: pointer;
  transition:
    color 0.15s ease,
    transform 0.15s ease;
}

.fav-btn:hover {
  transform: scale(1.2);
  color: #e0c56a;
}

.fav-btn.active {
  color: #f0b429;
}

.temp {
  color: var(--text-main, #1c2b3a);
  margin: 18px 0 10px !important;
}

.temp strong {
  font-size: 2.4rem;
  font-weight: 900;
  letter-spacing: -0.06em;
}

.badge {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 999px;
  text-align: center;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #fff;
}

.badge.hot {
  color: #c2410c;
  background-color: #ffedd5;
}

.badge.cool {
  color: #4978de;
  background-color: #dbeafe;
}

.detail-btn {
  margin-top: 12px;
  width: 100%;
  padding: 9px 0;
  border: 1px solid rgba(37, 99, 235, 0.2);
  background: rgba(37, 99, 235, 0.07);
  color: var(--brand-deep, #4978de);
  border-radius: 11px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.detail-btn:hover {
  color: #fff;
  border-color: var(--brand, #4978de);
  background: var(--brand, #4978de);
}
:global(.dark) .weather-card.is-hot {
  background: linear-gradient(145deg, var(--card-bg) 48%, rgba(124, 45, 18, 0.38));
}
:global(.dark) .weather-card.is-cool {
  background: linear-gradient(145deg, var(--card-bg) 48%, rgba(30, 64, 175, 0.3));
}

@media (max-width: 480px) {
  .weather-card {
    flex: 1 1 100%;
    max-width: 100%;
  }
}
</style>
