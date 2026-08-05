<script setup>
import { useConfigStore } from '@/stores/configStore'

defineProps({
  city: {
    type: Object,
    default: null,
  },
})

const configStore = useConfigStore()
</script>

<template>
  <div v-if="city" class="hot-banner">
    &#128293; 현재 가장 더운 지역은 <strong>{{ city.name }}</strong
    >, {{ configStore.convertTemp(city.temp) }}{{ configStore.unitSymbol }}입니다
  </div>
</template>

<style scoped>
.hot-banner {
  position: relative;
  overflow: hidden;
  padding: 16px 20px;
  color: #ff5000;
  background: linear-gradient(115deg, #fff1e8, #fff7d6 58%, #ffebc2);
  border: 1px solid rgba(249, 115, 22, 0.22);
  border-radius: 17px;
  box-shadow:
    inset 0 1px rgba(255, 255, 255, 0.8),
    0 10px 25px rgba(249, 115, 22, 0.09);
  font-size: 0.93rem;
  line-height: 1.6;
}
.hot-banner::after {
  content: '';
  position: absolute;
  width: 110px;
  height: 110px;
  top: -72px;
  right: -20px;
  border-radius: 50%;
  background: rgba(251, 146, 60, 0.18);
}
.hot-banner strong {
  font-weight: 850;
  color: #c2410c;
}
:global(.dark) .hot-banner {
  color: #fed7aa;
  background: linear-gradient(115deg, rgba(124, 45, 18, 0.72), rgba(113, 63, 18, 0.62));
  border-color: rgba(251, 146, 60, 0.28);
}
:global(.dark) .hot-banner strong {
  color: #fdba74;
}
</style>
