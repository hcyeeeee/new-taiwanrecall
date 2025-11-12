<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const news = ref([])
const loading = ref(true)
const lastUpdated = ref(null)
let intervalId = null

const fetchSheetData = async () => {
  try {
    const res = await $fetch('https://opensheet.elk.sh/1Zieq9rX5SpDe8K2dIbMOPIjY_7uQ0ilAcUIEr-iiGMA/工作表1')
    news.value = res
    lastUpdated.value = new Date().toLocaleString()
  } catch (e) {
    console.error('❌ 無法抓取 Google Sheet 資料', e)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchSheetData()

  // ✅ 每 10 分鐘更新一次
  intervalId = setInterval(fetchSheetData, 10 * 60 * 1000)
})

onBeforeUnmount(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>

<template>

  <div class="layout" id="news" data-aos="fade-up">
    <div class="titleout">
      <h2 class="title">罷免相關新聞</h2>
    </div>
    <div v-if="loading"></div>
    <div v-else class="layout_grid">
      <div class="layout_grid_news" v-for="item in news" :key="item.ID">
        <a :href="'https://www.ftvnews.com.tw/news/detail/' + item.ID" target="_blank">
          <div class="grid_cover">
            <img :src="item['圖片']" v-if="item['圖片']" />
          </div>
          <div class="grid_info">
            <h3>{{ item['標題'] }}</h3>
            <p>{{ item['日期'] }}</p>
          </div>
        </a>
      </div>
    </div>

  </div>
</template>

<style lang="scss" scoped>
@mixin phone {
  @media (min-width: 500px) {
    @content;
  }
}

@mixin pad {
  @media (min-width: 900px) {
    @content;
  }
}

@mixin web {
  @media (min-width: 1400px) {
    @content;
  }
}

.layout {
  margin: 1rem 0;
  padding: 1rem 0;
  background-color: rgba(217, 217, 217, 1)
}

.layout_grid {
  grid-template-columns: 1fr 1fr 1fr 1fr;
  max-width: 1500px;
  width: 90%;
  display: grid;
  gap: 1rem;
  margin: 1rem auto;

  @include pad {
    gap: 2rem;
    width: 95%;
  }

}


@media screen and (max-width: 1200px) {
  .layout_grid {
    grid-template-columns: 1fr 1fr 1fr;
  }
}

@media screen and (max-width: 768px) {
  .layout_grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media screen and (max-width: 500px) {
  .layout_grid {
    grid-template-columns: 1fr;
  }
}

.layout_grid_news img {
  width: 100%;
}

.layout_grid_news {
  border-radius: 20px;
  background: #ffdcb5;
  box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;
}






.layout_grid_news .grid_info h3 {
  background-color: white;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  white-space: normal;
  max-height: 55px;
  line-height: 150%;
  padding: 5px 10px;
  font-weight: 400;
  background: #FFDDBE;
  font-weight: 500;
  text-align: justify;
  font-size: 1.1rem;
}

.layout_grid_news .grid_info p {
  margin: 0;
  color: #737059ce;
  background: #FFDDBE;
  font-size: .8rem;
  border-radius: 0 0 15px 15px;
  padding: 5px 10px;
}

.layout_grid_news .grid_cover img {
  width: 100%;
  opacity: .8;
  transition: 0.3s;
  height: 150px;
  object-fit: cover;
  border-radius: 15px 15px 0 0;

  @include pad {
    height: 150px;
  }

  @include web {
    height: 200px;
  }
}

.layout_grid_news .grid_cover {
  max-height: 160px;
  overflow: hidden;
}

a {
  color: black;
}

a:hover .grid_cover img {
  opacity: 1;
}

p {
  text-align: right;
  padding-right: 1rem;
}

.titleout {
  display: flex;
  align-items: center;
  width: fit-content;
  justify-content: center;
  margin: auto;

  &::before {

    content: url("../assets/textbg.png");
    ;
  }

  &::after {

    content: url("../assets/textbg.png");
    ;
  }
}

h2 {
  line-height: 200%;
  font-weight: bold;
  text-align: center;
  font-size: 1.2rem;
  padding: 0 .5rem;

  @include pad {
    font-size: 1.6rem;
  }
}

.titleout {
  display: flex;
  align-items: center;
  width: fit-content;
  justify-content: center;
  margin: auto;

  &::before {
    content: url("/assets/textbg4.png");
    ;
  }

  &::after {
    content: url("/assets/textbg4.png");
    ;
  }


  @include phone {

    &::before {
      content: url("/assets/textbg4.png");
      ;
    }

    &::after {
      content: url("/assets/textbg4.png");
      ;
    }
  }


}

.title {
  background-size: cover;
  background-repeat: no-repeat;
  background: #fbe27a;
  width: fit-content;
  height: fit-content;
  display: flex;
  align-items: center;
}
</style>
