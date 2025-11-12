<script setup>
import { ref, onMounted, computed, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute();
const data = ref([]);
const activeTab = ref(0);
const getTimestamp = () => Math.floor(Date.now() / (1000 * 60)); // 每分鐘一個 timestamp

const fetchData = async () => {
  const timestamp = getTimestamp();
  //const url = `https://sheets.googleapis.com/v4/spreadsheets/1vyoO850W6eMb1OGqDZStqF0O7DreearKz2rTylJzTR0/values/罷免團體相關資料?alt=json&key=AIzaSyDEY0QH70TcZ8sMC6UXTtfZBvE7we-kyt8&t=${timestamp}`;
  const url = `https://www.ftvnews.com.tw/topics/dabaman/google.json?v=2`;
  try {
    const response = await fetch(url);
    const json = await response.json();
    data.value = json.values.slice(5); // 前面是表頭，略過
  } catch (error) {
    console.error("資料讀取失敗", error);
  }
};
const formatText = (text) => {
  if (!text) return ''; // 避免 undefined 錯誤
  return text
    .replace(/●/g, '<br>●')
    .replace(/(\d️⃣)/g, '<br><br>$1');
};

const groupedData = computed(() => {
  if (!data.value.length) return {}; // 確保 data 已經有值
  const groups = {};
  data.value.forEach(row => {
    const district = row[2];  // 改為「區」
    const city = row[3];      // 改為「市」
    if (!groups[city]) {
      groups[city] = {}; // 讓市變成物件
    }
    if (!groups[city][district]) {
      groups[city][district] = []; // 區才是陣列
    }
    groups[city][district].push(row);
  });

  return groups;
});
const filteredData = computed(() => {
  if (!groupedData.value) return {}; // 確保有資料
  if (activeTab.value === 0) {
    return groupedData.value; // 全部地區
  }
  const selectedCities = regions[activeTab.value]?.cityNos || [];
  const filtered = {};
  selectedCities.forEach((city) => {
    if (groupedData.value[city]) {
      filtered[city] = groupedData.value[city];
    }
  });
  return filtered;
});

const parseDate = (str) => {
  if (!str) return new Date(9999, 0, 1);
  const [m, d] = str.trim().split('/').map(Number);
  return new Date(new Date().getFullYear(), m - 1, d);
};

const flatSortedRows = computed(() => {
  const rows = [];
  for (const city in filteredData.value) {
    for (const district in filteredData.value[city]) {
      rows.push(...filteredData.value[city][district]);
    }
  }
  return rows
    .filter(row => row[31]) // 篩掉沒有日期的
    .sort((a, b) => parseDate(a[31]) - parseDate(b[31]));
});



onMounted(() => {
  fetchData();
  setInterval(() => {
    fetchData();
  }, 600000);
});


</script>

<template>
  <div class="all">
    <!-- <div class="titleout">
      <h2 class="title">罷免投票結果</h2>
    </div> -->
    <div>
      <div class="votedate_layout">
        <!-- 罷免成功 -->
        <div v-for="row in flatSortedRows.filter(row => row[32] === '罷免成功')" :key="row[12]"
          class="votedate_layout_success">
          <a :href="'https://www.ftvnews.com.tw/topics/taiwanrecall/list/' + row[12]"
            class="votedate_layout_item success">
            <div class="votedate_layout_top">
              <img :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/vote/vote' + row[5] + '.png?v=2'"
                :alt="row[5]" />
              <div class="time">{{ row[32] }}</div>
            </div>
            <div class="votedate_layout_bottom">
              <div class="name">
                <img class="party" :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[6] + '.png'"
                  :alt="row[6]" />
                {{ row[5] }}
              </div>
              <div class="zone">{{ row[3] }}{{ row[4] }}</div>
            </div>
          </a>
        </div>

        <!-- 罷免失敗 -->
        <div v-for="row in flatSortedRows.filter(row => row[32] === '罷免失敗')" :key="row[12]">
          <div class="try">
            <a :href="'https://www.ftvnews.com.tw/topics/taiwanrecall/list/' + row[12]"
              class="votedate_layout_item fail">
              <div class="votedate_layout_top">
                <img :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/vote/vote' + row[5] + '.png?v=2'"
                  :alt="row[5]" />
                <div class="time">{{ row[32] }}</div>
              </div>
              <div class="votedate_layout_bottom">
                <div class="name">
                  <img class="party" :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[6] + '.png'"
                    :alt="row[6]" />
                  {{ row[5] }}
                </div>
                <div class="zone">{{ row[3] }}{{ row[4] }}</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<style lang="scss" scoped>
@mixin phone {
  @media (min-width: 550px) {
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

.votedate_layout {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: start;
  overflow-x: scroll;
  overflow-y: hidden;
  gap: 1rem;
  width: 95%;
  margin: auto;
  max-width: 1580px;
  color: black;
  margin-bottom: 2rem;

  @include pad {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    overflow-x: hidden;
  }

  @include web {
    justify-content: start;
  }


  .votedate_layout_item {

    width: 150px;
    display: block;
    flex-direction: row;
    color: black;

    @include phone {
      width: 200px;
    }
  }

  .votedate_layout_top {
    background: FFDDBE;
    background: linear-gradient(0deg, #ffddbe 0%, rgba(255, 221, 190, 1) 68%, transparent 68%);
    position: relative;
    height: 200px;

    @include phone {
      height: 260px;
    }

    img {
      width: 150px;
      height: 200px;
      overflow: hidden;
      z-index: -1;

      @include phone {
        width: 200px;
        height: 260px;
      }
    }


    .time {
      background: #FFBA6C;
      color: #8E5800;
      position: absolute;
      bottom: 0rem;
      right: 0;
      font-size: 1.5rem;
      font-weight: 500;
      padding: 0.5rem 1rem;
    }
  }

  .votedate_layout_bottom {

    border: 6px solid #FFBA6C;
    border-radius: 0 0 25px 25px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin: auto;
    padding: .5rem;
    z-index: 10;

    .party {
      width: 25px;
      display: flex;
      margin-right: .5rem;

      @include phone {
        width: 40px;
      }
    }

    .name {
      display: flex;
      justify-content: start;
      align-items: center;
      font-size: 1.4rem;
      font-weight: 500;
      padding-bottom: .5rem;

      @include phone {
        font-size: 2.2rem;
      }
    }

    .zone {
      border-top: 1px solid black;
      display: flex;
      justify-content: end;
      align-items: center;
      padding-top: .5rem;
      font-size: 1rem;

      @include phone {
        font-size: 1.2rem;
      }
    }

  }


}



.fail {
  justify-content: center;
  overflow-x: none;
  overflow-y: none;

  .votedate_layout_item {

    width: 150px;
    display: block;
    flex-direction: row;
    color: black;

    @include phone {
      width: 200px;
    }
  }

  .votedate_layout_top {
    background: linear-gradient(0deg, #BBBBBB 0%, #BBBBBB 68%, transparent 68%);
    position: relative;
    height: 200px;

    @include phone {
      height: 260px;
    }

    img {
      width: 150px;
      height: 200px;
      overflow: hidden;
      z-index: -1;

      @include phone {
        width: 200px;
        height: 260px;
      }
    }


    .time {
      background: transparent;
      color: #000000;
      letter-spacing: .1rem;
      position: relative;
      bottom: 3rem;
      right: -.3rem;
      font-size: 1.5rem;
      font-weight: 500;
      padding: 0.5rem 1rem;
      transform: rotate(5deg);
      filter: drop-shadow(1px 0 0 #ff1e26) drop-shadow(0 1px 0 #EE1D23) drop-shadow(-1px 0 0 #EE1D23) drop-shadow(0 -1px 0 #EE1D23);




      @include phone {
        bottom: 4rem;
        font-size: 2.2rem;
        width: 200px;
        height: 260px;
      }
    }
  }

  .votedate_layout_bottom {

    border: 6px solid #BBBBBB;
    border-radius: 0 0 25px 25px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin: auto;
    padding: .5rem;
    z-index: 10;

    .party {
      width: 25px;
      display: flex;
      margin-right: .5rem;

      @include phone {
        width: 40px;
      }
    }

    .name {
      display: flex;
      justify-content: start;
      align-items: center;
      font-size: 1.4rem;
      font-weight: 500;
      padding-bottom: .5rem;

      @include phone {
        font-size: 2.2rem;
      }
    }

    .zone {
      border-top: 1px solid black;
      display: flex;
      justify-content: end;
      align-items: center;
      padding-top: .5rem;
      font-size: 1rem;

      @include phone {
        font-size: 1.2rem;
      }
    }
  }


}




.success {
  justify-content: center;
  overflow-x: none;
  overflow-y: none;

  .votedate_layout_item {

    width: 150px;
    display: block;
    flex-direction: row;
    color: black;

    @include phone {
      width: 200px;
    }
  }

  .votedate_layout_top {
    background: linear-gradient(0deg, #ffddbe 0%, rgba(255, 221, 190, 1) 68%, transparent 68%);
    position: relative;
    height: 200px;

    @include phone {
      height: 260px;
    }

    img {
      width: 150px;
      height: 200px;
      overflow: hidden;
      z-index: -1;

      @include phone {
        width: 200px;
        height: 260px;
      }
    }


    .time {
      background: transparent;
      color: #000000;
      letter-spacing: .2rem;
      position: relative;
      bottom: 3rem;
      right: -.3rem;
      font-size: 1.6rem;
      font-weight: 500;
      padding: 0.5rem 1rem;
      transform: rotate(5deg);
      filter: drop-shadow(1px 0 0 #ff1e26) drop-shadow(0 1px 0 #EE1D23) drop-shadow(-1px 0 0 #EE1D23) drop-shadow(0 -1px 0 #EE1D23);
      color: #ff1e26 !important;
      transform: rotate(5deg);
      filter: drop-shadow(1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 1.2px 0 rgb(3, 3, 3)) drop-shadow(-1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 -1.2px 0 rgb(0, 0, 0));
      text-shadow: #1b010125 2.5px 3px 2px;



      @include phone {
        bottom: 4rem;
        font-size: 2.2rem;
        width: 200px;
        height: 260px;
      }
    }
  }

  .votedate_layout_bottom {

    border: 6px solid #FFBA6C;
    border-radius: 0 0 25px 25px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin: auto;
    padding: .5rem;
    z-index: 10;

    .party {
      width: 25px;
      display: flex;
      margin-right: .5rem;

      @include phone {
        width: 40px;
      }
    }

    .name {
      display: flex;
      justify-content: start;
      align-items: center;
      font-size: 1.4rem;
      font-weight: 500;
      padding-bottom: .5rem;

      @include phone {
        font-size: 2.2rem;
      }
    }

    .zone {
      border-top: 1px solid black;
      display: flex;
      justify-content: end;
      align-items: center;
      padding-top: .5rem;
      font-size: 1rem;

      @include phone {
        font-size: 1.2rem;
      }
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

h2 {
  line-height: 200%;
  font-weight: bold;
  text-align: center;
  font-size: 1.2rem;
  padding: 0 .5rem;
  text-align: center;

  @include pad {
    font-size: 1.5rem;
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
</style>