<script setup>
import { ref, onMounted, computed, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute();
const baurl = decodeURIComponent(route.params.baurl);
const data = ref([]);
const isMobile = ref(true);
const activeTab = ref(0);
const { data2, error, refresh } = useAsyncData("dabaman", () =>
  $fetch("https://www.ftvnews.com.tw/topics/taiwanrecall/dabaman.json?V=3")
);
const fetchData = async () => {
  try {
    const response = await fetch(
      //'https://sheets.googleapis.com/v4/spreadsheets/1vyoO850W6eMb1OGqDZStqF0O7DreearKz2rTylJzTR0/values/罷免團體相關資料?alt=json&key=AIzaSyDEY0QH70TcZ8sMC6UXTtfZBvE7we-kyt8'
      'https://www.ftvnews.com.tw/topics/dabaman/google.json?v=5'
    );
    const json = await response.json();
    data.value = json.values.slice(5);
    console.log("Fetched data:", data.value); // 輸出資料查看
  } catch (error) {
    console.error("資料讀取失敗", error);
  }
};


const isImageAvailable = computed(() => {
  return row[18] === 'TRUE'
})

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

const regions = [
  { name: "全部地區", cityNos: [] },
  { name: "北部地區", cityNos: ["宜蘭縣", "基隆市", "台北市", "新北市", "桃園市", "新竹市", "新竹縣"] },
  { name: "中部地區", cityNos: ["苗栗縣", "台中市", "彰化縣", "雲林縣", "南投縣"] },
  { name: "南部地區", cityNos: ["嘉義市", "嘉義縣", "台南市", "高雄市", "屏東縣", "澎湖縣"] },
  { name: "東部地區", cityNos: ["花蓮縣", "台東縣"] },
  { name: "離島地區", cityNos: ["金門縣", "連江縣"] },
  { name: "原住民選區", cityNos: ["山地原住民", "平地原住民"] },
];


onMounted(() => {

  fetchData();
  setInterval(() => {
    fetchData();
  }, 600000);
});


const styleIndex = ref(2); // 0 -> style1, 1 -> style2, 2 -> style3
const styles = ["style1", "style2", "style3"];
const currentStyle = computed(() => styles[styleIndex.value]);
const changeStyle = () => {
  styleIndex.value = (styleIndex.value + 1) % styles.length;
};
</script>

<template>
  <div class="all">
    <div class="titleout">
      <h2 class="title">罷免進度及資訊</h2>
    </div>

    <div class="listdata">

      <div v-for="(districts, city) in filteredData" :key="city">
        <div v-for="(rows, district) in districts" :key="district">
          <div v-for="(row, rowIndex) in rows" :key="'row-' + rowIndex" v-show="row[12] == baurl">

            <div class="layout_candidate">
              <div class="layout_candidatedata">
                <div class="layout_candidatedata_up">
                  <h1>{{ row[8] }}</h1>
                  <div class="layout_candidatedata_up_inner">
                    <div class="profile_layout">
                      <img v-if="row[10] === 'TRUE'" class="profile"
                        :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[9] + '.jpg?v=1'">
                      <img v-else class="profile" :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/暫無圖片.jpg'">
                      <div class="profile_layout_right">
                        <h3> 被罷免人：{{ row[5] }}</h3>
                        <h3> 選區：{{ row[3] }}</h3>
                        <h3> <img :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[0] + '.png'"></h3>
                        <div>
                          <div class="number_layout">
                            <div class="number">
                              <div>一階連署數遞交數：<span>{{ row[19] }}</span></div>
                              <!-- <div>二階連署數遞交數：<span>2,577+</span></div> -->
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>


                  </div>
                </div>
                <div class="layout_candidatedata_down">
                  <div class="layout_candidatedata_down_border1">
                    <h2> {{ row[8] }}</h2>
                    <div> {{ row[10] }} </div>
                    <h2> 罷免相關資訊 </h2>
                    <div>●選區：{{ row[3] }} {{ row[4] }} </div>
                    <div>●寄件地址：{{ row[14] }}</div>
                    <div><a :href="row[15]">●網址：{{ row[15] }} </a></div>
                    <span>※最新罷免資訊以罷免團體官方公告為</span>
                  </div>
                  <div class="layout_candidatedata_down_border2">
                    <div class="layout_candidatedata_down_border2_up">

                      <div>
                        <img class="profile" :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/無資訊.jpg'">
                        <!-- <img class="profile" :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/暫無圖片.jpg'"> -->
                      </div>
                      <h2 v-if="row[17]"> 領銜人： {{ row[17] }} </h2>
                      <h2 v-else> 領銜人：暫無資訊 </h2>
                    </div>
                    <h2> 罷免理由 </h2>
                    <div>
                      <div v-html="formatText(row[11])"></div>
                      <br>
                      <span>※上列罷免理由為罷免團體網站及宣傳內容，最終版以成案後的中選會公告為準。</span>
                    </div>
                  </div>
                </div>

                <div class="buttonall">
                  <div class="button1"><a :href="row[15]" target="_blank">前往罷免官方網站</a></div>
                  <div class="button2">分享給好友 <i class="fa-solid fa-share"></i></div>
                  <nuxt-link to="/" class="button1"> ⬅ 回罷免清單表</nuxt-link>
                </div>
              </div>
            </div>
            <div>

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


.listdata {
  font-size: 1.2rem;
}

.profile {
  max-width: 200px;
  width: 100%;
}


.profile_layout {
  display: flex;
  width: 100%;
  flex-direction: column;

  @include pad {
    flex-direction: row;
  }


  .profile_layout_right {
    flex-direction: column;
    display: flex;
    justify-content: center;
    margin: auto;
    align-items: center;
  }
}


.progress {
  width: 80%;
  margin: auto;
}

.layout_candidate {
  border: 4px solid orange;
  max-width: 1400px;
  margin: 1rem auto;
  background: white;
  border-radius: 15px;
  width: 95%;
  line-height: 150%;

  .layout_candidatedata {
    display: flex;
    gap: 1rem;
    flex-direction: column;

    .layout_candidatedata_up {


      .layout_candidatedata_up_inner {
        display: flex;
        gap: 1rem;
        flex-direction: column;
        justify-content: center;
        align-items: start;
        margin: 1rem auto;
        width: 90%;
        text-align: justify;

        @include pad {
          flex-direction: row;
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem
        }

        img {
          margin: auto;
          width: 100%;
        }

        h3 {
          font-size: 1.4rem;
          font-weight: 500;
          line-height: 140%;


          @include pad {
            font-size: 1.4rem;
          }
        }

        .number_layout {
          font-weight: 500;
          font-size: 1.2rem;
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;

          @include phone {
            display: flex;
            flex-direction: column;

            span {
              color: orange;

            }
          }
        }
      }
    }
  }



  .layout_candidatedata_down {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    width: 95%;
    justify-content: center;
    margin: auto;

    @include pad {
      flex-direction: row;
      display: grid;
      grid-template-columns: 1fr 2fr;
    }

    .layout_candidatedata_down_border1 {
      border: 5px solid #FF7A00;
      border-radius: 15px;
      border-radius: 30px 0px 30px 0px;
      padding: 1rem;

      div {
        margin: auto;
        line-height: 150%;
        font-size: 1.2rem;

        img {
          display: flex;
          justify-content: center;
        }
      }
    }

    .layout_candidatedata_down_border2 {
      border: 5px solid #FF7A00;
      border-radius: 15px;
      border-radius: 30px 0px 30px 0px;
      padding: 1rem;

      .layout_candidatedata_down_border2_up {
        display: grid;
        grid-template-columns: 1fr 1fr;

        img {
          width: 100px;
          border-radius: 1000px;
          width: 150px;
          height: 150px;
          object-fit: cover;
        }

        h2 {
          margin: auto;
        }
      }


      div {

        margin: auto;
        line-height: 150%;

        img {
          display: flex;
          justify-content: center;
        }
      }
    }

  }

}


.black {
  width: 50px;
  height: fit-content;
  border-radius: 1000px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: auto;
}

.black1 {
  width: 100%;
  height: 10px;
  border-radius: 1000px;
  background: pink;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: auto;
}

.blackall {
  display: flex;
  flex-direction: row;
}

.style1 {
  background: rgb(255, 255, 255);
}

.style2 {
  background-color: blue;
  background: linear-gradient(.25turn, rgb(0, 0, 0), 50%, rgb(235, 235, 235));
}

.style3 {
  background-color: rgb(0, 0, 0);
}

.fa-circle-check {
  width: 300px;
}

.voteresult {
  background-color: pink;
}


.buttonall {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 1rem;

  div {
    padding: 1rem;
    border-radius: 10px;
    border: 1px solid black;
    cursor: pointer;
  }

  .button1 {
    background-color: #DA8600;
    color: white
  }

  .button2 {
    color: #DA8600;
    background-color: white
  }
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
    content: url("../assets/textbg2.png");
    ;
  }

  &::after {
    content: url("../assets/textbg2.png");
    ;
  }


  @include phone {

    &::before {
      content: url("/assets/textbg.png");
      ;
    }

    &::after {
      content: url("/assets/textbg.png");
      ;
    }
  }


}
</style>
