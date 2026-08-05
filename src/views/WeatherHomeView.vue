<script setup>
import { ref, computed, watch, watchEffect, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'

import BaseDashboardCard from '@/components/exercise/BaseDashboardCard.vue'
import SearchBar from '@/components/exercise/SearchBar.vue'
import WeatherCard from '@/components/exercise/WeatherCard.vue'
import HottestWeatherRegion from '@/components/exercise/HottestWeatherRegion.vue'

const router = useRouter()
const route = useRoute()
const weatherList = ref([])
const searchQuery = ref('')
const selectedCityInfo = ref('')
const isLoading = ref(false)
const errorMessage = ref('')

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

const CITY_LIST = [
  { id: 'city_01', name: '서울', query: 'Seoul,KR' },
  { id: 'city_02', name: '부산', query: 'Busan,KR' },
  { id: 'city_03', name: '대구', query: 'Daegu,KR' },
  { id: 'city_04', name: '인천', query: 'Incheon,KR' },
  { id: 'city_05', name: '광주', query: 'Gwangju,KR' },
  { id: 'city_06', name: '대전', query: 'Daejeon,KR' },
  { id: 'city_07', name: '울산', query: 'Ulsan,KR' },
  { id: 'city_08', name: '수원', query: 'Suwon,KR' },
  { id: 'city_09', name: '익산', query: 'Iksan,KR' },
  { id: 'city_10', name: '제주', query: 'Jeju,KR' },
]
const STATUS_MAP = {
  Clear: '맑음',
  Clouds: '구름',
  Rain: '비',
  Drizzle: '비',
  Snow: '눈',
  Thunderstorm: '뇌우',
}

const fetchWeatherList = async () => {
  if (!API_KEY) {
    errorMessage.value = '.env 파일에 VITE_OPENWEATHER_API_KEY를 설정해 주세요.'
    return
  }

  isLoading.value = true
  errorMessage.value = ''

  try {
    const responses = await Promise.all(
      CITY_LIST.map((city) =>
        axios.get(BASE_URL, {
          params: {
            q: city.query,
            appid: API_KEY,
            units: 'metric',
            lang: 'kr',
          },
        }),
      ),
    )

    weatherList.value = responses.map((res, index) => ({
      id: CITY_LIST[index].id,
      name: CITY_LIST[index].name,
      temp: Math.round(res.data.main.temp),
      status: STATUS_MAP[res.data.weather[0].main] ?? res.data.weather[0].description,
    }))

    console.log('GET 성공:', weatherList.value)
  } catch (error) {
    const status = error.response?.status
    if (status === 401) {
      errorMessage.value = 'API 키가 올바르지 않거나 아직 활성화되지 않았습니다. (최대 2시간 소요)'
    } else if (status === 429) {
      errorMessage.value = '호출 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.'
    } else {
      errorMessage.value = '날씨 정보를 불러오지 못했습니다. 네트워크 상태를 확인해 주세요.'
    }
    console.error('GET 실패:', error)
  } finally {
    isLoading.value = false
  }
}

const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim()
  if (!query) return weatherList.value
  return weatherList.value.filter((weather) => weather.name.includes(query))
})
const hottestCity = computed(() => {
  if (weatherList.value.length === 0) return null
  return weatherList.value.reduce((max, c) => (c.temp > max.temp ? c : max))
})
watch(selectedCityInfo, (newVal, oldVal) => {
  console.log('지역 선택:', oldVal, '->', newVal)
})

watchEffect(() => {
  console.log('검색어 변경 감지:', searchQuery.value)
})

const handleUpdateQuery = (value) => {
  searchQuery.value = value
  router.replace({ path: route.path, query: value ? { search: value } : {} })
}

const handleSelectCard = (weather) => {
  selectedCityInfo.value = weather.name

  window.alert(
    `${weather.name}의 현재 날씨는 ${weather.status}이고, 현재 기온은 ${weather.temp}도입니다.`,
  )
}

const handleClickDetail = (weather) => {
  router.push('/weather/' + weather.id)
}

onMounted(() => {
  if (route.query.search) {
    searchQuery.value = route.query.search
  }
  fetchWeatherList()
})
</script>

<template>
  <div class="app-container">
    <header class="page-header">
      <h2>날씨 대시보드</h2>
      <p class="subtitle">OpenWeatherMap 실시간 데이터로 지역별 날씨를 확인하세요</p>
    </header>

    <div>
      <BaseDashboardCard>
        <SearchBar :search-query="searchQuery" @update-query="handleUpdateQuery" />
      </BaseDashboardCard>

      <BaseDashboardCard>
        <div class="section-head">
          <h4>지역별 날씨 현황</h4>
          <span class="count">{{ filteredWeatherList.length }}개 도시</span>
        </div>
        <HottestWeatherRegion :city="hottestCity" />
        <p v-if="isLoading" class="state-text">실시간 기상 데이터를 불러오는 중입니다...</p>

        <div v-else-if="errorMessage" class="state-text error">
          <p>{{ errorMessage }}</p>
          <button class="retry" @click="fetchWeatherList">다시 시도</button>
        </div>

        <p v-else-if="searchQuery && filteredWeatherList.length === 0" class="state-text">
          '{{ searchQuery }}'와(과) 일치하는 도시가 없습니다.
        </p>

        <div v-else class="weather-cards">
          <WeatherCard
            v-for="weather in filteredWeatherList"
            :key="weather.id"
            :weather="weather"
            @select-card="handleSelectCard"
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
  max-width: 1240px;
  margin: 0 auto;
  padding: 0;
  color: var(--text-main, #1c2b3a);
}

@media (max-width: 768px) {
  .app-container {
    padding: 16px;
  }
}

.page-header {
  position: relative;
  margin-bottom: 28px;
  padding: 12px 6px 24px;
}

h2 {
  margin: 0 0 7px;
  font-size: clamp(2rem,5vw,3.25rem);
  font-weight: 900;
  letter-spacing: -0.065em;
  line-height: 1.1;
  background: linear-gradient(105deg,var(--text-main,#10213d),var(--brand,#2563eb) 62%,#0ea5e9);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.subtitle {
  font-size: 1rem;
  color: var(--text-sub, #6b7c8f);
  margin: 0;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

h4 {
  font-size: 1.25rem;
  font-weight: 850;
  margin: 4px 0 8px;
  letter-spacing: -0.01em;
}

.count {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--brand-deep, #1746b3);
  background-color: rgba(37,99,235,.11);
  padding: 5px 11px;
  border-radius: 999px;
}

.weather-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 18px;
  margin-top: 14px;
}

.state-text {
  padding: 24px 16px;
  text-align: center;
  color: var(--text-sub, #6b7c8f);
  font-size: 0.9rem;
  background-color: transparent;
  border: 1px dashed var(--border, #c9d6e4);
  border-radius: 10px;
  line-height: 1.6;
}

.state-text.error {
  color: #be123c;
  border-color: #f0c4bc;
  border-style: solid;
}

.state-text.error p {
  margin: 0 0 12px;
}

.retry {
  padding: 7px 16px;
  border: 1px solid #f0c4bc;
  background-color: transparent;
  color: #be123c;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.retry:hover {
  background-color: rgba(226, 84, 62, 0.08);
}

.status-bar {
  width: fit-content;
  max-width: 100%;
  margin: 22px auto 0;
  padding: 11px 20px;
  border-radius: 999px;
  font-size: 0.92rem;
  text-align: center;
  letter-spacing: 0.01em;
  background-color: var(--card-bg, #ffffff);
  border: 1px solid var(--border, #dde6ef);
  color: var(--text-sub, #6b7c8f);
  box-shadow: 0 10px 26px rgba(30,64,175,.08);
  backdrop-filter: blur(14px);
}

.status-bar.active {
  color: var(--text-main, #1c2b3a);
  font-weight: 600;
  border-color: #3574d4;
}

.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #3574d4;
  margin-right: 8px;
  vertical-align: middle;
  box-shadow: 0 0 0 5px rgba(37,99,235,.12);
}
.app-container > div { display: flex; flex-direction: column; gap: 22px; }
@media (max-width: 640px) { .page-header { padding-inline: 8px; } .weather-cards { grid-template-columns: 1fr; } }
</style>
