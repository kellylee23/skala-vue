<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { useConfigStore } from '@/stores/configStore'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faSun,
  faCloud,
  faCloudRain,
  faSnowflake,
  faCloudBolt,
  faCloudSun,
  faFire,
  faTemperatureHalf,
  faArrowLeft,
} from '@fortawesome/free-solid-svg-icons'
import outfit1 from '@/assets/outfits/outfit1.png'
import outfit2 from '@/assets/outfits/outfit2.png'
import outfit3 from '@/assets/outfits/outfit3.png'
import outfit4 from '@/assets/outfits/outfit4.png'
import outfit5 from '@/assets/outfits/outfit5.png'
import outfit6 from '@/assets/outfits/outfit6.png'
import outfit7 from '@/assets/outfits/outfit7.png'
import outfit8 from '@/assets/outfits/outfit8.png'
import outfit9 from '@/assets/outfits/outfit9.png'
import outfit10 from '@/assets/outfits/outfit10.png'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()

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

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

const city = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')

const fetchCityDetail = async (cityId) => {
  const target = CITY_LIST.find((c) => c.id === cityId)
  if (!target) {
    errorMessage.value = `해당 도시(${cityId})의 정보를 찾을 수 없습니다.`
    return
  }

  if (!API_KEY) {
    errorMessage.value = '.env 파일에 VITE_OPENWEATHER_API_KEY를 설정해 주세요.'
    return
  }

  isLoading.value = true
  errorMessage.value = ''

  try {
    const { data } = await axios.get(BASE_URL, {
      params: {
        q: target.query,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr',
      },
    })

    city.value = {
      id: target.id,
      name: target.name,
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      status: STATUS_MAP[data.weather[0].main] ?? data.weather[0].description,
      humidity: data.main.humidity,
      wind: data.wind.speed,
      pressure: data.main.pressure,
    }

    console.log('GET 성공:', city.value)
  } catch (error) {
    const status = error.response?.status
    if (status === 401) {
      errorMessage.value = 'API 키가 올바르지 않거나 아직 활성화되지 않았습니다. (최대 2시간 소요)'
    } else if (status === 429) {
      errorMessage.value = '호출 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.'
    } else {
      errorMessage.value = '상세 정보를 불러오지 못했습니다. 네트워크 상태를 확인해 주세요.'
    }
    console.error('GET 실패:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchCityDetail(route.params.cityId)
})

const getWeatherIcon = (status) => {
  const iconMap = {
    맑음: faSun,
    구름: faCloud,
    비: faCloudRain,
    눈: faSnowflake,
    뇌우: faCloudBolt,
  }

  return iconMap[status] ?? faCloudSun
}
const outfitRecommendation = computed(() => {
  if (!city.value) {
    return null
  }

  return getOutfitRecommendation(city.value.temp)
})

const getOutfitRecommendation = (temp) => {
  if (temp >= 28) {
    return {
      image: outfit1,
      title: '한여름 옷차림',
      description: '민소매, 반팔, 반바지처럼 통풍이 잘되는 가벼운 옷을 추천해요.',
    }
  }

  if (temp >= 25) {
    return {
      image: outfit2,
      title: '가벼운 여름 옷차림',
      description: '반팔 티셔츠와 얇은 바지가 잘 어울려요.',
    }
  }

  if (temp >= 22) {
    return {
      image: outfit3,
      title: '반팔과 얇은 겉옷',
      description: '낮에는 반팔, 아침과 저녁에는 쌀쌀할 수 있으니, 얇은 셔츠를 함께 준비하세요.',
    }
  }

  if (temp >= 19) {
    return {
      image: outfit4,
      title: '얇은 긴팔 옷차림',
      description: '얇은 긴팔 티셔츠나 셔츠, 긴바지를 추천해요.',
    }
  }

  if (temp >= 16) {
    return {
      image: outfit5,
      title: '가벼운 재킷',
      description: '카디건이나 얇은 재킷을 함께 입으면 좋아요.',
    }
  }

  if (temp >= 13) {
    return {
      image: outfit6,
      title: '니트와 가벼운 외투',
      description: '니트와 재킷 등 보온성이 있는 옷을 추천해요.',
    }
  }

  if (temp >= 10) {
    return {
      image: outfit7,
      title: '도톰한 겉옷',
      description: '두께감 있는 재킷을 준비해 주세요.',
    }
  }

  if (temp >= 6) {
    return {
      image: outfit8,
      title: '코트가 필요한 날씨',
      description: '코트와 니트처럼 따뜻한 옷차림이 좋아요.',
    }
  }

  if (temp >= 1) {
    return {
      image: outfit9,
      title: '겨울 옷차림',
      description: '두꺼운 코트나 패딩과 함께 목도리, 귀마개 등을 준비해 주세요.',
    }
  }

  return {
    image: outfit10,
    title: '한겨울 방한 옷차림',
    description: '두꺼운 패딩과 목도리, 장갑 등 방한용품을 챙겨주세요.',
  }
}
</script>

<template>
  <div class="detail">
    <p v-if="isLoading" class="state-text">기상관측 정보를 불러오는 중입니다...</p>
    <div v-else-if="errorMessage" class="state-text error">
      <p>{{ errorMessage }}</p>
      <button @click="router.push('/')">대시보드로 돌아가기</button>
    </div>

    <template v-else-if="city">
      <h2>{{ city.name }} 상세 기상관측 정보</h2>

      <ul>
        <li>
          현재 기온:
          <strong>{{ configStore.convertTemp(city.temp) }}{{ configStore.unitSymbol }}</strong>
          (체감 {{ configStore.convertTemp(city.feelsLike) }}{{ configStore.unitSymbol }})
        </li>
        <li class="weather-status">
          <span>하늘 상태</span>

          <span class="status-value">
            <FontAwesomeIcon :icon="getWeatherIcon(city.status)" class="weather-icon" />
            {{ city.status }}
          </span>
        </li>
        <li>습도: {{ city.humidity }}%</li>
        <li>풍속: {{ city.wind }} m/s</li>
        <li>기압: {{ city.pressure }} hPa</li>
      </ul>

      <div v-if="city.temp >= 25" class="badge hot">
        <FontAwesomeIcon :icon="faFire" />
        <span>더움(25도 이상)</span>
      </div>

      <div v-else class="badge cool">
        <FontAwesomeIcon :icon="faSnowflake" />
        <span>선선함(25도 미만)</span>
      </div>

      <section v-if="outfitRecommendation" class="outfit-section">
        <div class="outfit-heading">
          <div>
            <p class="outfit-label">오늘의 추천 옷차림</p>
            <h3>{{ outfitRecommendation.title }}</h3>
          </div>

          <span class="outfit-temperature">
            {{ configStore.convertTemp(city.temp) }}{{ configStore.unitSymbol }}
          </span>
        </div>

        <div class="outfit-content">
          <div class="outfit-image-wrapper">
            <img
              :src="outfitRecommendation.image"
              :alt="`${city.name} ${outfitRecommendation.title} 추천 이미지`"
              class="outfit-image"
            />
          </div>

          <div class="outfit-description">
            <FontAwesomeIcon :icon="faTemperatureHalf" class="description-icon" />

            <p>{{ outfitRecommendation.description }}</p>
          </div>
        </div>
      </section>

      <button type="button" @click="router.push('/')">
        <FontAwesomeIcon :icon="faArrowLeft" />
        대시보드로 돌아가기
      </button>
    </template>
  </div>
</template>

<style scoped>
.detail {
  max-width: 560px;
  margin: 0 auto;
  padding: 24px;
  background-color: var(--card-bg, #fff);
  border: 1px solid var(--border, #dde6ef);
  border-radius: 14px;
  color: var(--text-main, #1c2b3a);
}

h2 {
  font-size: 1.3rem;
  font-weight: 800;
  margin: 0 0 16px;
  letter-spacing: -0.02em;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

li {
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border, #dde6ef);
  font-size: 0.95rem;
  color: var(--text-sub, #6b7c8f);
}

li strong {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--text-main, #1c2b3a);
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 16px;
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #fff;
}

.badge.hot {
  background-color: #e2543e;
}

.badge.cool {
  background-color: #3574d4;
}

.state-text {
  padding: 20px 0;
  text-align: center;
  color: var(--text-sub, #6b7c8f);
  font-size: 0.92rem;
  line-height: 1.6;
}

.state-text.error {
  color: #be123c;
}

.state-text.error p {
  margin: 0 0 14px;
}

button {
  display: block;
  margin: 20px auto 0;
  padding: 9px 18px;
  border: 1px solid var(--border, #c9d6e4);
  background-color: var(--card-bg, #f4f8fc);
  color: var(--text-main, #1c2b3a);
  border-radius: 9px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

button:hover {
  border-color: #3574d4;
}

.weather-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.status-value {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--text-main, #1c2b3a);
  font-weight: 700;
}

.outfit-section {
  margin-top: 24px;
  padding: 20px;
  background-color: var(--card-sub-bg, #f5f8fc);
  border: 1px solid var(--border, #dde6ef);
  border-radius: 14px;
}

.outfit-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.outfit-label {
  margin: 0 0 5px;
  color: var(--text-sub, #6b7c8f);
  font-size: 0.78rem;
  font-weight: 700;
}

.outfit-heading h3 {
  margin: 0;
  color: var(--text-main, #1c2b3a);
  font-size: 1.05rem;
}

.outfit-temperature {
  flex-shrink: 0;
  padding: 5px 10px;
  background-color: var(--card-bg, #fff);
  border: 1px solid var(--border, #dde6ef);
  border-radius: 999px;
  color: var(--text-main, #1c2b3a);
  font-size: 0.82rem;
  font-weight: 700;
}

.outfit-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.outfit-image-wrapper {
  overflow: hidden;
  width: 100%;
  aspect-ratio: 16 / 10;
  background-color: #fff;
  border-radius: 12px;
}

.outfit-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.outfit-description {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: var(--text-sub, #6b7c8f);
}

.outfit-description p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.6;
}

.description-icon {
  flex-shrink: 0;
  margin-top: 4px;
  color: #3574d4;
}

.weather-icon {
  color: #3574d4;
}

li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.info-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.info-label svg {
  width: 17px;
  color: #3574d4;
}

.info-value {
  display: inline-flex;
  align-items: flex-end;
  flex-direction: column;
  gap: 2px;
  color: var(--text-main, #1c2b3a);
  font-weight: 700;
}

.info-value small {
  color: var(--text-sub, #6b7c8f);
  font-size: 0.75rem;
  font-weight: 500;
}

button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
}
</style>
