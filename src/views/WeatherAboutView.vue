<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="about">
    <h2>About My Services..</h2>
    <p>
      이 서비스는 주요 도시의 실시간 기상관측 정보를 한눈에 확인할 수 있는 날씨 대시보드입니다. Vue
      3와 Vue Router를 기반으로 제작되었으며, 도시별 카드에서 상세 페이지로 이동해 기온, 습도, 풍속
      등 세부 관측 데이터, 온도별 추천 의상을 확인할 수 있습니다.
    </p>
    <RouterLink to="/">← 메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>
