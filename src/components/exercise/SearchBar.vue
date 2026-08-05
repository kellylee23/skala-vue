<script setup>
defineProps({
  searchQuery: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update-query'])
</script>

<template>
  <div class="search-bar">
    <label for="city-search">도시 검색</label>
    <input
      id="city-search"
      type="text"
      :value="searchQuery"
      @input="emit('update-query', $event.target.value)"
      placeholder="도시 이름을 입력하세요. (예: 서울)"
    />
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-main, #1f1f1f);
  letter-spacing: -0.01em;
}

input {
  min-height: 54px;
  padding: 13px 18px 13px 48px;
  border: 1px solid var(--border, #c9c9c9);
  border-radius: 17px;
  font-size: 1rem;
  font-weight: 550;
  color: var(--text-main, #1f1f1f);
  background:
    linear-gradient(45deg, transparent 48%, var(--text-sub, #64748b) 49% 52%, transparent 53%) 27px
      31px/8px 8px no-repeat,
    radial-gradient(circle, transparent 45%, var(--text-sub, #64748b) 47% 61%, transparent 63%) 17px
      14px/17px 17px no-repeat,
    color-mix(in srgb, var(--card-bg, #fff) 72%, transparent);
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

input::placeholder {
  color: #c9c9c9;
}

input:focus {
  outline: none;
  border-color: var(--brand, #50b0da);
  box-shadow:
    0 0 0 4px rgba(37, 99, 235, 0.13),
    0 12px 30px rgba(37, 99, 235, 0.1);
}
</style>
