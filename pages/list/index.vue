//google資料
<script setup>
import { ref, onMounted, computed } from 'vue';
import { useScreenSize } from "./composables/ScreenSize";
const { isMobile } = useScreenSize();
const data = ref([]);
const activeTab = ref(0);


const fetchData = async () => {
  try {
    const response = await fetch(
      //'https://sheets.googleapis.com/v4/spreadsheets/1vyoO850W6eMb1OGqDZStqF0O7DreearKz2rTylJzTR0/values/罷免團體相關資料?alt=json&key=AIzaSyDEY0QH70TcZ8sMC6UXTtfZBvE7we-kyt8'
      'https://www.ftvnews.com.tw/topics/dabaman/google.json?v=3'
    );
    const json = await response.json();
    data.value = json.values.slice(5);
    console.log("Fetched data:", data.value); // 輸出資料查看
  } catch (error) {
    console.error("資料讀取失敗", error);
  }
};

const groupedData = computed(() => {
  if (!data.value.length) return {}; // 確保 data 已經有值
  const groups = {};
  data.value.forEach(row => {
    const district = row[2];
    const city = row[3];
    const baurl = row[12];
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
  console.log("activeTab:", activeTab.value);  // 輸出當前選擇的 tab
  console.log("groupedData:", groupedData.value); // 輸出分組後的資料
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

const regions = [
  { name: "全部地區", cityNos: ["宜蘭縣", "基隆市", "台北市", "新北市", "桃園市", "新竹市", "新竹縣", "苗栗縣", "台中市", "彰化縣", "雲林縣", "南投縣", "嘉義市", "嘉義縣", "台南市", "高雄市", "屏東縣", "澎湖縣", "花蓮縣", "台東縣", "金門縣", "連江縣", "山地原住民", "平地原住民"] },
  { name: "北部地區", cityNos: ["宜蘭縣", "基隆市", "台北市", "新北市", "桃園市", "新竹市", "新竹縣"] },
  { name: "中部地區", cityNos: ["苗栗縣", "台中市", "彰化縣", "雲林縣", "南投縣"] },
  { name: "南部地區", cityNos: ["嘉義市", "嘉義縣", "台南市", "高雄市", "屏東縣", "澎湖縣"] },
  { name: "東部地區", cityNos: ["花蓮縣", "台東縣"] },
  { name: "離島地區", cityNos: ["金門縣", "連江縣"] },
  { name: "原住民選區", cityNos: ["山地原住民", "平地原住民"] },
];

// 階段顏色
const getStatusClass = (status) => {
  const statusMap = {
    "審查": "text-black",
    "補件": "text-orange-500",
    "連署": "text-red",
    "罷免案成立": "text-red",
    "罷免成功": "text-red",
    "未送件": "text-gray",
    "宣布取消": "text-gray",
    "罷免失敗": "text-gray",
  };
  return Object.entries(statusMap).find(([key]) => status.includes(key))?.[1] || "";
};

onMounted(() => {
  fetchData();
  setInterval(() => {
    fetchData();
  }, 600000);
});
import { useRouter } from "vue-router";
const router = useRouter();

const goToCandidatePage = (baurl) => {
  if (baurl) {
    router.push(`/list/${encodeURIComponent(baurl)}`);
  }
};

</script>

<template>
  <div class="list">
    <br>
    <div class="titleout">
      <h1 class="title">2025全台大罷免清單</h1>
    </div>
    <span>2025全台大罷免第二階段陸續進行中，請持續鎖定民視新聞網！</span>
    <span>*連結更新請私訊
      <a href="http://m.me/FTVNews53" target="_blank">民視新聞粉專</a>
    </span>

    <div class="tab-menu" v-if="isMobile">
      <select v-model="activeTab">
        <option v-for="(tab, index) in regions" :key="index" :value="index">
          {{ tab.name }}
        </option>
      </select>
    </div>

    <!-- 電腦版標籤選單 -->
    <div class="tab-menu" v-else>
      <h3 v-for="(tab, index) in regions" :key="index" :class="{ active: activeTab === index }"
        @click="activeTab = index">
        {{ tab.name }}
      </h3>
    </div>

    <!-- 顯示資料 -->

    <div v-if="filteredData" class="city-container">
      <div v-for="(districts, city) in filteredData" :key="city">
        <div>
          <div v-for="(rows, district) in districts" :key="district" class="district-container">
            <h2 class="city-title">{{ city }}</h2>
            <div class="titleitem">
              <div>階段</div>
              <div class="canditem">姓名</div>
              <div class="baname">罷免活動</div>
            </div>

            <div class="out">
              <div v-for="(row, rowIndex) in rows" :key="'row-' + rowIndex" class="row-item">

                <div>
                  <div v-if="row[0] !== '未送件' && row[0] !== '宣布取消'" :href="row[15]" target="_blank"
                    class="arealink cityitem" @click="goToCandidatePage(row[12])">
                    <div :class="getStatusClass(row[0])">{{ row[0] }}</div>
                    <!-- 圖片政黨/姓名-->
                    <div class="canditem"
                      style="display: flex; justify-content: center; width: 70px;text-align: center;">
                      <img class="partyicon"
                        :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[6] + '.png?v=2'"
                        :alt="row[6]" />
                      {{ row[5] }}
                    </div>
                    <!-- 罷免團體名稱   如果有顯示罷免團體名稱，無則顯示罷免ＸＸＸ-->
                    <a v-if="row[8]" target="_blank" class="baname" style=" font-size: 13px; width: 65px;">
                      <div style="width: 70px;text-align: center; font-size: 13px;">{{ row[8] }}</div>
                    </a>
                    <a v-else target="_blank" class="baname" style=" font-size: 13px; width: 65px;">
                      <div style="width: 70px;text-align: center; font-size: 13px;">罷免{{ row[5] }}</div>
                    </a>
                  </div>
                  <div v-else class="cityitem" style="background: lightgray;" @click="goToCandidatePage(row[12])">
                    <div class="row-item ">
                      <div style="display: flex; justify-content: center; width: 80px;  text-align: center;"
                        :class="getStatusClass(row[0])">{{ row[0] }}</div>
                      <div class="canditem"
                        style="display: flex; justify-content: center; width: 70px;text-align: center;">
                        <img class="partyicon"
                          :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[6] + '.png?v=2'"
                          :alt="row[6]" />
                        {{ row[5] }}
                      </div>
                      <a v-if="row[8]" target="_blank" class="baname" :href="row[15]"
                        style="background:#7F7F7F; font-size: 13px; width: 65px;">
                        <div style="width: 70px;text-align: center; font-size: 13px;">{{ row[8] }}</div>
                      </a>
                      <a v-else target="_blank" class="baname"
                        style="background:#7F7F7F; font-size: 13px; width: 65px;">
                        <div style="width: 70px;text-align: center; font-size: 13px;">暫無發現 連署社團</div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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

.text-black {
  color: black;
}

.text-orange-500 {
  color: #ff7b00;
}

.text-red {
  color: #FC0000;
}

.text-gray {
  color: #757575;
}

// .disabled {
//   pointer-events: none;
//   /* 禁用點擊 */
//   opacity: 0.6;
//   /* 讓視覺上顯示不可點擊 */
// }

.list {
  max-width: 1500px;
  margin: auto;
  overflow-x: hidden;
}

.city-container {
  margin-bottom: 30px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;


  @include phone {
    width: 90%;
    margin: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;

  }

  @include pad {
    grid-template-columns: 1fr 1fr 1fr;
    width: 95%;
  }

  @include web {
    width: 100%;
    grid-template-columns: 1fr 1fr 1fr 1fr;

  }
}

.city-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 15px;
}

.row-item {

  background-color: #ffffff;
  border-radius: 5px;
}

.row-item a {
  color: #007BFF;
  text-decoration: none;

}

.row-item a:hover {
  text-decoration: underline;
}

.district-container {
  border: 5px solid #FFBA6C;
  border-radius: 20px;
  background: white;
  width: 90%;
  margin: auto;
  display: flex;
  gap: .5rem;
  flex-direction: column;
  box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;

  @include phone {
    width: 95%;

  }
}

.out {

  overflow-y: scroll;
  overflow-x: hidden;
  max-height: 150px;
  border-radius: 20px;

  @include pad {
    height: 300px;
    max-height: 200px;
  }
}

.partyicon {
  width: 20px;
  height: 20px;
}


.arealink {
  display: flex;
  justify-content: center;
  align-items: center;
}

.cityitem {
  display: flex;
  gap: 0rem;
  background: rgba(255, 187, 109, 0.6156862745);
  border-radius: 10px;
  padding: 0.5rem;
  margin: auto;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.8rem;
  font-weight: 500;
  width: 95%;
  min-height: 50px;
}

.canditem {}


.cityitem {
  display: flex;
  gap: .5rem;
  background: #ffbb6d9d;
  border-radius: 10px;
  padding: .5rem;
  margin: auto;
  justify-content: space-around;
  align-items: center;
  margin-bottom: .8rem;
  font-weight: 500;
  width: 90%;

  div {
    font-size: 1rem;

    @include pad {
      font-size: 1rem;

    }

    &:first-child {
      max-width: 75px;
      line-height: 150%;
      text-align: center;
      display: contents;

      @include pad {
        max-width: 33%;

      }
    }

    &:nth-child(2) {
      max-width: 33%;
      white-space: nowrap;
      align-items: center;
      display: flex;
      justify-content: center;
      gap: 5px;
    }

    &:nth-child(3) {
      max-width: 100px;
      font-size: .9rem;
      text-align: center;
      line-height: 130%;
      width: 20px;
    }
  }

  &:hover {
    background: #f8b263cb;
  }

  .baname {
    background: #e58d00;
    border: 1px solid black;
    color: white;
    border-radius: 100px;
    padding: .3rem .5rem;
    padding-bottom: .5rem;
    max-width: 30%;
    text-decoration: unset;
    box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.2) 0px 0px 0px 0px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset;
    width: fit-content;
    width: 70px;
    text-align: center;
    font-size: 13px;

    div {
      align-items: center;
      font-size: .9rem;

      @include phone {
        font-size: .9rem;
      }
    }
  }
}

.titleitem {
  display: flex;
  justify-content: space-around;
  box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;
  padding: .5rem;
}

.city-title {
  margin: .5rem auto;
  width: fit-content;
}



.titleout {
  display: flex;
  align-items: center;
  width: fit-content;
  justify-content: center;
  margin: auto;

  &::before {
    content: url("../assets/textbg4.png");
    ;
  }

  &::after {
    content: url("../assets/textbg4.png");
    ;
  }


  @include phone {

    &::before {
      content: url("../assets/textbg4.png");
      ;
    }

    &::after {
      content: url("../assets/textbg4.png");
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

h3 {
  font-size: 1.2rem;
  color: black;
  background: white;
  border: 4px solid #FFBA6C;
  width: fit-content;
  border-radius: 0 20px 0 20px;
  padding: .5rem;
  cursor: pointer;
  margin: 1rem 0;
  font-weight: 500;

  &:hover {
    background: #ffb53680;
    box-shadow: #ffb53680 5px 5px 0px 0px;
  }
}



span {
  color: rgba(0, 0, 0, 0.5);
  margin: 1rem auto;
  width: fit-content;
  display: flex;
  width: fit-content;
  display: flex;
  width: 90%;
  justify-content: center;
}


.tab-menu {
  display: flex;
  flex-direction: row;
  gap: 1rem;
  justify-content: center;
  margin: .5rem auto 1rem;
  background: rgba(255, 255, 255, 0.83);
  border-radius: 10px;
  width: fit-content;


  @include phone {
    background: transparent;

  }
}

.tab-menu h3 {
  cursor: pointer;
  padding: 10px 15px;
  transition: background-color 0.3s ease, color 0.3s ease;
  box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;
}

.tab-menu h3.active {
  background: #FFBA6C;
  color: #000000;
}


h1,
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
</style>
