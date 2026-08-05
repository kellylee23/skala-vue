import { defineStore } from 'pinia'

const STORAGE_KEY = 'weather-config'

export const useConfigStore = defineStore('config', {
  // state
  state: () => ({
    unit: 'celsius', // 'celsius' | 'fahrenheit'
    theme: 'light', // 'light' | 'dark'
    favorites: [], // 즐겨찾기
  }),

  // getters
  getters: {
    unitSymbol: (state) => (state.unit === 'celsius' ? '°C' : '°F'),
    isDark: (state) => state.theme === 'dark',
    favoriteCount: (state) => state.favorites.length,
    hasNoFavorite: (state) => state.favorites.length === 0,
    favoriteIds: (state) => state.favorites.map((city) => city.id),
  },

  // actions
  actions: {
    toggleUnit() {
      this.unit = this.unit === 'celsius' ? 'fahrenheit' : 'celsius'
      this.saveToStorage()
    },

    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      this.saveToStorage()
    },

    toggleFavorite(city) {
      const exists = this.favorites.some((item) => item.id === city.id)
      if (exists) {
        this.favorites = this.favorites.filter((item) => item.id !== city.id)
      } else {
        this.favorites = [...this.favorites, { id: city.id, name: city.name }]
      }
      this.saveToStorage()
    },

    clearFavorites() {
      this.favorites = []
      this.saveToStorage()
    },

    convertTemp(celsius) {
      if (this.unit === 'fahrenheit') {
        return Math.round((celsius * 9) / 5 + 32)
      }
      return celsius
    },

    saveToStorage() {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          unit: this.unit,
          theme: this.theme,
          favorites: this.favorites,
        }),
      )
    },

    loadFromStorage() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (!saved) return

        const parsed = JSON.parse(saved)
        if (parsed.unit) this.unit = parsed.unit
        if (parsed.theme) this.theme = parsed.theme
        if (Array.isArray(parsed.favorites)) {
          this.favorites = parsed.favorites.filter((city) => city && city.id && city.name)
        }
      } catch (error) {
        console.error('설정 불러오기 실패:', error)
      }
    },
  },
})
