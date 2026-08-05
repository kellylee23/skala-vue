# skala-vue

# 🌤️ 날씨 대시보드

OpenWeatherMap API 실시간 데이터를 활용해 국내 10개 지역의 날씨를 확인해 보았습니다.

이번 수업은 Vue 3 Composition API 기반으로 하여 날씨 정보 확인 뿐만아니라 날씨별 옷차림, 현재 가장 더운 지역의 날씨를 뚜렷이 확인 가능합니다.

- **배포 링크**: [skala-vue-amber.vercel.app](skala-vue-amber.vercel.app)

- **저장소**: [https://github.com/kellylee23/skala-vue](https://github.com/kellylee23/skala-vue)

## 기술 스택

Vue 3 (Composition API) · Vue Router · Pinia · Axios · Element Plus · Font Awesome · Vite

## 구현 기능

### 1. 검색 & 필터링 (반응형 상태 · computed · watch)

- `searchQuery` 입력에 따라 `filteredWeatherList`(computed)로 우리나라 지역 10곳 실시간 확인 가능

- 검색어를 URL 쿼리(`?search=`)와 동기화하여 새로고침·공유 시에도 검색 상태 유지

- `watch`로 지역 선택 변화 추적, `watchEffect`로 검색어 변경 감지

- 가장 더운 지역을 `computed`로 계산해 배너로 표시

### 2. 컴포넌트 분리 (props / emit / slot)

- **WeatherHomeView**: 부모 역할 — 모든 반응형 데이터 보유 (WeatherParent 대체)

- **BaseDashboardCard**: `<slot>`으로 검색 영역·목록 영역의 공통 레이아웃 제공

- **SearchBar**: props로 검색어 수신, `update-query` emit으로 부모에 전달

- **WeatherCard**: props로 지역 객체 수신, `select-card` / `click-detail` emit (상세보기는 `.stop` 수식어로 버블링 차단)

### 3. Vue Router

- `/` 대시보드, `/weather/:cityId` 동적 상세, `/about` 소개, `/:pathMatch(.*)*` 404 처리

- 전 라우트 지연 로딩(lazy loading) 적용

- 상세보기 클릭 시 `router.push`로 네비게이션 추가

### 4. Pinia 전역 상태 (configStore)

- 온도 단위(℃/℉) 토글 — `convertTemp`로 메인·상세 화면 모두 변환 적용

- 다크 모드 테마 토글 (CSS 변수 기반)

- 즐겨찾기 추가/해제/전체 해제 + 네비게이션 드롭다운

- `localStorage` 저장/복원으로 새로고침 후에도 설정 유지

### 5. Axios API 연동 (로딩 · 에러 처리)

- `Promise.all`로 10개 지역 날씨 병렬 요청

- `isLoading` 로딩 문구, `errorMessage` 상태별 분기(401 키 오류 / 429 한도 초과 / 네트워크), 재시도 버튼 제공

- 상세 페이지에서 기온·체감온도·습도·풍속·기압 표시 + 기온 구간별 옷차림 추천

### 6. UI 라이브러리

- Element Plus 전역 등록, `ElBacktop` 적용을 통해 스크롤 해도 위로 올라오게끔 플로팅 액션 버튼 추가

## 실행 방법

```bash

npm install

# .env 파일 생성 후 OpenWeatherMap API 키 등록

# VITE_OPENWEATHER_API_KEY=발급받은키



npm run dev      # 개발 서버

npm run build    # 프로덕션 빌드 → dist/

npm run preview  # 빌드 결과 로컬 확인

```

## 폴더 구조

```

src/

├── main.js               # Pinia·Router·Element Plus 전역 등록

├── App.vue               # 네비게이션 바, 즐겨찾기 드롭다운, 다크모드 루트

├── router/index.js       # 라우트 정의 (지연 로딩, catch-all)

├── stores/configStore.js # 단위·테마·즐겨찾기 전역 상태 + localStorage

├── assets/outfits        # 날씨별 옷차림 관련 이미지 10장

├── components/

│   ├── UnitToggler.vue

│   └── exercise/

│       ├── BaseDashboardCard.vue

│       ├── SearchBar.vue

│       ├── WeatherCard.vue

│       └── HottestWeatherRegion.vue

└── views/

    ├── WeatherHomeView.vue    # 메인 대시보드 (부모 컴포넌트)

    ├── WeatherDetailView.vue  # 지역별 상세 + 옷차림 추천

    ├── WeatherAboutView.vue

    └── NotFoundView.vue

```

## 어려웠던 점과 해결 과정

- **상세 페이지가 다른 지역를 보여주는 버그**: 목록과 상세 페이지에 `CITY_LIST`를 각각 정의했더니 id 매핑 순서가 어긋나서 부산 카드를 눌렀는데 수원 날씨가 뜨는 문제가 있었다. 이를 해결하기 위해 리스트를 공용 컴포넌트로 만들어 사용하였다.

## 🔍 제출 전 셀프 코드리뷰

- **단일 책임**: SearchBar는 입력 전달만, WeatherCard는 표시와 이벤트 emit만 담당하고 데이터 소유는 HomeView에 모아 역할을 분리했다. 다만 HomeView가 API 호출, 필터링, 라우팅을 모두 들고 있어 다음엔 재사용이 가능한 API로직으로 분리해보고 싶다.

- **반응형 남용**: `CITY_LIST`, `STATUS_MAP`처럼 변하지 않는 데이터는 ref로 감싸지 않고 일반 상수로 두어 불필요한 반응형을 피했다.

- **로딩·에러 처리**: 로딩 문구, 401/429/네트워크 오류별 안내 메시지, 재시도 버튼으로 요청 중, 실패 상황을 사용자에게 전달했다.

- **네이밍**: `fetchWeatherList`, `handleClickDetail`, `hasNoFavorite`처럼 동사+대상 형태로 이름만 보고 역할을 알 수 있게끔 이름을 작성하였다.
