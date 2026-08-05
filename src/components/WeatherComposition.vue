<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faFire } from '@fortawesome/free-solid-svg-icons'
import { faSnowflake } from '@fortawesome/free-solid-svg-icons'

const searchQuery = ref('')
const selectedCityInfo = ref('')

//mockup data
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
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

const showWeather = (city) => {
  selectedCityInfo.value = city.name
}

const showWeatherDetails = (cityName, status, temp) => {
  window.alert(`${cityName}의 현재 날씨는 ${status}이고, 현재 기온은 ${temp}도입니다.`)
}
</script>

<template>
  <div>
    <h2>과제 2: 날씨(컴포지션)</h2>
    <hr />
    <div>
      <section class="box-div">
        <h4>도시 검색</h4>

        <input
          type="text"
          :value="searchQuery"
          @input="(e) => (searchQuery = e.target.value)"
          placeholder="검색할 도시 이름 입력"
        />
        <p>
          검색 중인 도시: <strong>{{ searchQuery }}</strong>
        </p>
      </section>

      <section class="box-div">
        <h4>지역별 날씨 현황</h4>

        <p v-if="searchQuery && filteredWeatherList.length === 0" class="no-result">
          검색 결과와 일치하는 도시가 없습니다.
        </p>

        <div v-else class="weather-cards">
          <div
            v-for="weather in filteredWeatherList"
            :key="weather.id"
            class="weather-card"
            @click="showWeather(weather)"
          >
            <p>{{ weather.name }} ({{ weather.status }})</p>
            <p>현재기온 : {{ weather.temp }}°C</p>

            <div
              v-if="weather.temp >= 25"
              style="color: white; background-color: red; font-weight: bold"
            >
              <FontAwesomeIcon :icon="faFire" />더움(25도 이상)
            </div>
            <div v-else style="color: white; background-color: blue; font-weight: bold">
              <FontAwesomeIcon :icon="faSnowflake" />선선함(25도 미만)
            </div>
            <button @click.stop="showWeatherDetails(weather.name, weather.status, weather.temp)">
              상세보기
            </button>
          </div>
        </div>
      </section>
      <div class="status-bar">
        <span v-if="selectedCityInfo">{{ selectedCityInfo }} 선택</span>
        <span v-else>카드를 클릭하거나 검색해 보세요.</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import '@/assets/exercise.css';
</style>
