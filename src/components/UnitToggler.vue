<script setup>
import { useConfigStore } from '@/stores/configStore'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons'

const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggler">
    <span class="label">날씨단위: {{ configStore.unitSymbol }}</span>
    <button @click="configStore.toggleUnit()">단위변경</button>
    <button @click="configStore.toggleTheme()">
      <FontAwesomeIcon v-if="configStore.isDark" :icon="faSun" />
      <FontAwesomeIcon v-else :icon="faMoon" />
    </button>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: flex;
  align-items: center;
  gap: 7px;
}
.label {
  font-size: 0.85rem;
  color: var(--text-sub);
}
button {
  min-height: 40px;
  padding: 7px 12px;
  border: 1px solid var(--border);
  background-color: var(--card-bg);
  color: var(--text-main);
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}
button:hover {
  color: var(--brand);
  border-color: var(--brand);
  transform: translateY(-1px);
}
@media (max-width: 760px) { .label { display: none; } }
</style>
