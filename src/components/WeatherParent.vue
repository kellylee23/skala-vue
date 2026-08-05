<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import BaseDashboardCard from './exercise/BaseDashboardCard.vue'
import SearchBar from './exercise/SearchBar.vue'
import WeatherCard from './exercise/WeatherCard.vue'
import HottestWeatherRegion from './exercise/HottestWeatherRegion.vue'

const router = useRouter()

const searchQuery = ref('')
const selectedCityInfo = ref('')

//mockup data
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '익산', temp: 22, status: '맑음' },
])

const filteredWeatherList = computed(() => {
  if (!searchQuery.value) return weatherList.value

  return weatherList.value.filter((weather) => weather.name.includes(searchQuery.value))
})

watch(selectedCityInfo, (newVal, oldVal) => {
  console.log('지역 선택:', oldVal, '->', newVal)
})

watchEffect(() => {
  console.log('검색어 변경 감지:', searchQuery.value)
})

const handleUpdateQuery = (value) => {
  searchQuery.value = value
}

const handleClickDetail = (weather) => {
  router.push(`/weather/${weather.id}`)
}

const handleSelectedCard = (weather) => {
  selectedCityInfo.value = weather.name
  window.alert(
    `${weather.name}의 현재 날씨는 ${weather.status}이고, 현재 기온은 ${weather.temp}도입니다.`,
  )
}
</script>

<template>
  <div class="app-container">
    <header class="page-header">
      <h2>날씨 대시보드</h2>
      <p class="subtitle">지역별 날씨를 검색하고 카드로 확인하세요</p>
    </header>

    <div>
      <BaseDashboardCard>
        <SearchBar :search-query="searchQuery" @update-query="handleUpdateQuery" />
      </BaseDashboardCard>

      <BaseDashboardCard>
        <div class="section-head">
          <h4>지역별 날씨 현황</h4>
          <span class="count">{{ filteredWeatherList.length }}개 도시</span>
          <HottestWeatherRegion :cities="CITY_LIST" />
        </div>

        <p v-if="searchQuery && filteredWeatherList.length === 0" class="no-result">
          '{{ searchQuery }}'와(과) 일치하는 도시가 없습니다.
        </p>

        <div v-else class="weather-cards">
          <WeatherCard
            v-for="weather in filteredWeatherList"
            :key="weather.id"
            :weather="weather"
            @select-card="handleSelectedCard"
            @click-detail="handleClickDetail"
          />
        </div>
      </BaseDashboardCard>

      <div class="status-bar" :class="{ active: selectedCityInfo }">
        <span v-if="selectedCityInfo"><i class="dot"></i>{{ selectedCityInfo }} 선택</span>
        <span v-else>카드를 클릭하거나 검색해 보세요.</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
  min-height: 100vh;
  background-color: #efefef;
  color: #1f1f1f;
}

@media (max-width: 768px) {
  .app-container {
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .app-container {
    padding: 12px 8px;
  }
}

.page-header {
  padding-bottom: 14px;
  border-bottom: 1px solid #dde6ef;
}

h2 {
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 4px;
  letter-spacing: -0.02em;
}

.subtitle {
  font-size: 0.9rem;
  color: #c9c9c9;
  margin: 0;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

h4 {
  font-size: 1.1rem;
  font-weight: 700;
  margin: 4px 0 8px;
  letter-spacing: -0.01em;
}

.count {
  font-size: 0.78rem;
  font-weight: 700;
  color: #4978de;
  background-color: #c9c9c9;
  padding: 3px 10px;
  border-radius: 999px;
}

.weather-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 12px;
}

.no-result {
  padding: 24px 16px;
  text-align: center;
  color: #c9c9c9;
  font-size: 0.9rem;
  background-color: #f7fafd;
  border: 1px dashed #c9c9c9;
  border-radius: 10px;
}

.status-bar {
  margin-top: 20px;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.92rem;
  text-align: center;
  letter-spacing: 0.01em;
  background-color: #ffffff;
  border: 1px solid #dde6ef;
  color: #c9c9c9;
}

.status-bar.active {
  color: #1f1f1f;
  font-weight: 600;
  border-color: #4978de;
}

.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #4978de;
  margin-right: 8px;
  vertical-align: middle;
}
</style>
