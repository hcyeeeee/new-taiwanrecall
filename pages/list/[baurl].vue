<script setup>
import { ref, onMounted, computed, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute();
const baurl = decodeURIComponent(route.params.baurl);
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

// 今天日期字串
const today = new Date()
const yyyy = today.getFullYear()
const mm = String(today.getMonth() + 1).padStart(2, '0')
const dd = String(today.getDate()).padStart(2, '0')
const formattedToday = `${yyyy}-${mm}-${dd}`

// 計算兩個日期的天數差
const dateDiff = (fromDate, toDate) => {
  const parseDate = (str) => {
    const currentYear = new Date().getFullYear()
    if (!str.match(/\d{4}/)) {
      str = `${currentYear}/${str}`
    }
    return new Date(str)
  }

  const from = parseDate(fromDate)
  const to = parseDate(toDate)
  const diffMs = to.getTime() - from.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}



onMounted(() => {
  fetchData();
  setInterval(() => {
    fetchData();
  }, 12000000);
});


const copyUrl = async () => {
  const url = window.location.href + '?utm_source=list&utm_medium=copybutton';
  try {
    await navigator.clipboard.writeText(url); // 等待複製完成
    alert('網址複製成功!');
  } catch (err) {
    console.error('複製失敗:', err);
  }
};




</script>

<template>
  <div class="all">
    <div class="titleout">
      <h2 class="title">罷免進度及資訊</h2>
    </div>
    <div class="listdata ">
      <div v-for="(districts, city) in filteredData" :key="city">
        <div v-for="(rows, district) in districts" :key="district">
          <div v-for="(row, rowIndex) in rows" :key="'row-' + rowIndex" v-show="row[12] == baurl" class="out">
            <div class="layout_candidate">
              <div class="layout_candidatedata">
                <div class="layout_candidatedata_up">
                  <h1 v-if="row[8]"> {{ row[8] }}</h1>
                  <h1 v-else> 罷免{{ row[5] }}</h1>
                  <div class="layout_candidatedata_up_inner">
                    <!-- //圖片 -->
                    <div class="profile_layout">
                      <div class="profile">
                        <img v-if="row[9]"
                          :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[5] + '.jpg?v=3'">
                        <img v-else class="profile"
                          :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/無圖霸團.png'">
                        <div v-if="row[28]">
                          <span>
                            <template v-if="dateDiff(formattedToday, row[28]) >= 0">
                              <h2 class="time_stop">
                                二階連署法定截止日{{ row[28] }}

                              </h2>
                              <br>
                              <div class="time_big">
                                倒數<span style="color: red;">
                                  <template v-if="dateDiff(formattedToday, row[28]) >= 0">
                                    {{ dateDiff(formattedToday, row[28]) }}
                                  </template>
                                  <template v-else>
                                    已截止
                                  </template></span>天
                              </div>
                            </template>
                            <template v-else>
                              已截止
                            </template>
                            <br>
                            <h2 class="time_stop" v-if="row[29] !== null">
                              (罷團收件截止日{{ row[30] }})
                            </h2>
                          </span>
                        </div>
                      </div>
                      <div class=" profile_layout_right ">
                        <div class=" orange-bg ">
                          <div class=" margin1">
                            <h3> 被罷免人：{{ row[5] }}</h3>
                            <h3 class="font-small"> 選區：{{ row[3] }}{{ row[4] }}</h3>
                            <h3 class="font-small" v-if="row[26]"> ({{ row[26] }})</h3>
                            <h3>各階段罷免門檻（人數）</h3>
                            <p class="font-small">提議人數1%：{{ row[23] }}｜二階連署數10％：{{ row[24] }}｜罷免案投票：{{ row[25] }}</p>
                          </div>
                        </div>
                        <div class="number_layout ">
                          <div class="number orange-bg ">
                            <div class="margin1">一階連署遞交數：<span style="font-size: 28px;">{{ row[19] }}</span></div>
                          </div>
                          <div class="number orange-bg ">
                            <div class="margin1">二階連署數：<span style="font-size: 28px;">{{ row[20]
                                }}</span><br>
                              <span v-if="row[21]" style="color: red;"> 收件進度
                                <span style="font-size: 28px;color: red;">
                                  {{ row[22] }}</span></span>
                            </div>
                          </div>
                        </div>
                        <span v-if="row[21]" class="updatetime"> (更新日期：{{
                          row[21] }})</span>
                        <h3 style="white-space: nowrap"> <img
                            :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[0] + '.png'">
                          {{ row[0] }}
                        </h3>
                      </div>

                    </div>
                  </div>
                </div>
                <div class="layout_candidatedata_down">
                  <div class="layout_candidatedata_down_border1 ">
                    <h2 v-if="row[8]"> {{ row[8] }}</h2>
                    <h2 v-else> 罷免{{ row[5] }}</h2>
                    <div> {{ row[10] }} </div>
                    <h2> 罷免相關資訊 </h2>
                    <div>●選區：{{ row[3] }} {{ row[4] }} </div>
                    <div>●寄件地址：{{ row[14] }}</div>
                    <span style="font-size: 1rem;color:#D64937;">※最新罷免資訊以罷免團體官方公告為準</span>
                  </div>
                  <div class="layout_candidatedata_down_border2">
                    <h2> 領銜人</h2>

                    <div class=" layout_candidatedata_down_border2_up">
                      <div class="layout_candidatedata_down_border2_up">
                        <div v-if="row[18] !== 'FALSE'">
                          <img class="profile"
                            :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[17] + '.jpg?v=1'">
                        </div>
                        <div v-else>
                          <img class="profile" src="https://www.ftvnews.com.tw/topics/taiwanrecall/img/無圖領銜.png">

                        </div>
                      </div>
                      <div class="layout_candidatedata_down_border2_up">
                        <div v-if="row[17] !== null" style="font-size: 1.6rem;font-weight: 600;"> {{ row[17] }} </div>
                        <div v-else> 暫無資訊 </div>
                      </div>
                    </div>
                    <h2> 罷免理由 </h2>
                    <div>
                      <div v-html="formatText(row[11])"></div>
                      <br>
                      <span style="font-size: 1rem;color:#D64937;">
                        ※上列罷免理由為罷免團體網站及宣傳內容，最終版以成案後的中選會公告為準。
                      </span>
                    </div>
                  </div>
                </div>
                <div class="buttonall">
                  <div class="button1"><a :href="row[15]" target="_blank">前往罷免官方網站</a></div>
                  <div class="button2" @click="copyUrl()">分享給好友 </div>

                </div>

                <nuxt-link to="/list" class="back"> ⬅ 回罷免清單表</nuxt-link>

              </div>
            </div>
            <div>
              <div class="titleout">
                <h2 class="title">罷免大事紀</h2>
              </div>
              <br>
              <!-- <div class="videobox2">
                <iframe :src="'https://e.infogram.com/' + row[27] + '?src=embed'" height="1100" scrolling="no"
                  frameborder="0" style="border:none;" allowfullscreen="allowfullscreen"></iframe>
              </div> -->
              <div class="infogram_img">
                <img :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/infogram/' + row[5] + '.jpg?v=1'">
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

.infogram_img {
  max-width: 1280px;
  margin: auto;
  width: 95%;

  img {
    width: 100%;
  }
}


.videobox {
  position: relative;
  width: 100%;
  height: 0;
  // padding-bottom: 56.25%;
  padding-bottom: 56.25%;


  @include phone {
    padding-bottom: 56.25%;
  }
}

.videobox iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 10px;
}


.videobox2 {
  position: relative;
  width: 95%;
  margin: auto;
  height: 0;
  // padding-bottom: 56.25%;
  padding-bottom: 120%;

  @include pad {
    width: 60%;
    padding-bottom: 100%;
  }

}

.videobox2 iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 10px;
}


.red {
  color: red;
}

.margin1 {
  margin: 1rem;
}

.orange-bg {
  background: #ffddbec0;
  border-left: 5px solid #DA8600;
  width: 100%;
}

.iframe-container {
  display: flex;
  justify-content: center;
  width: 95%
}

.infogram-out {
  max-width: 1500px;
  margin: auto;

}

.phone {
  display: flex;

  @include phone {
    display: none;
  }
}

.web {

  display: none;

  @include phone {
    display: flex;
    width: 100%;
    justify-content: center;
  }

}

.out {
  width: 95%;
  margin: auto;

  @include phone {
    width: 100%;
  }
}



.listdata {
  font-size: 1.2rem;
}

.profile {
  max-width: 300px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0rem;
}


.profile_layout {
  display: flex;
  width: 100%;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;

  @include pad {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 2rem;
  }


  .profile_layout_right {
    flex-direction: column;
    display: flex;
    justify-content: center;
    margin: 0 auto;
    align-items: start;
    width: 100%;
    gap: 1rem;
  }
}


.progress {
  width: 80%;
  margin: auto;
}

.layout_candidate {


  margin: 1rem auto;

  width: 95%;
  line-height: 150%;

  @include phone {
    width: 95%;
  }

  .layout_candidatedata {
    display: flex;
    gap: 2rem;
    flex-direction: column;
    max-width: 1500px;
    background: white;
    border-radius: 15px;
    justify-content: center;
    margin: auto;
    border: 4px solid orange;

    .layout_candidatedata_up {


      .layout_candidatedata_up_inner {
        display: flex;
        gap: 1rem;
        flex-direction: column;
        justify-content: center;
        align-items: start;
        margin: 1rem auto;
        width: 95%;
        text-align: justify;

        @include pad {
          flex-direction: row;
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem
        }

        img {
          margin: 0 auto;
          width: 100%;
        }

        h3 {
          font-size: 1.4rem;
          font-weight: 500;
          line-height: 150%;
          margin: .3rem auto;


          @include pad {
            font-size: 1.5rem;
          }
        }

        .number_layout {
          font-weight: 500;
          font-size: 1.2rem;
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          width: 100%;

          span {
            color: #DA8600;
          }

          @include phone {
            display: flex;
            flex-direction: row;


            span {
              color: #DA8600;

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
      border-radius: 0px 30px 0px 30px;
      padding: 1rem;

      div {
        margin: 1rem auto;
        line-height: 150%;
        font-size: 1.1rem;

        @include pad {
          font-size: 1.2rem;
        }

        img {
          display: flex;
          justify-content: center;
        }
      }
    }

    .layout_candidatedata_down_border2 {
      border: 5px solid #DA8600;
      border-radius: 15px;
      border-radius: 0px 30px 0px 30px;
      padding: 1rem;

      @include pad {
        padding: 2rem;

      }

      .layout_candidatedata_down_border2_up {
        display: grid;
        grid-template-columns: 1fr;
        margin: 1rem 0;

        @include phone {
          display: grid;
          grid-template-columns: 1fr 2fr;
        }

        img {
          width: 100px;
          border-radius: 1000px;
          width: 150px;
          height: 150px;
          object-fit: cover;
          margin: auto;
        }

        h2 {
          margin: auto;
          font-size: 2rem;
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
  padding: .5rem;
  font-size: 1rem;
  font-size: 1rem;
  flex-wrap: wrap;

  @include phone {
    padding: 1rem;
    font-size: 1.1rem;
  }

  div {
    padding: .5rem;
    border-radius: 10px;
    border: 1px solid black;
    cursor: pointer;
  }


  a {
    color: white;
    white-space: wrap;
  }

  .button1 {
    background-color: #DA8600;
    color: white;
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
  border-bottom: 4px solid black;
  text-align: start;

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


.back {
  color: black !important;
  border: 0px;
  font-size: 1.2rem;
  margin: auto;
  margin-bottom: 1rem;
  border-bottom: 1px solid black;
}

.updatetime {
  color: rgb(174, 174, 174) !important;
  display: flex;
  justify-content: end;
  width: 100%;
  font-size: .9rem;
}

h1 {
  font-size: 40px
}

.number-size {
  font-size: 2rem;
}

.font-small {
  font-size: 1.1rem !important;
}

h3 {
  display: flex;
  flex-direction: column-reverse;
  margin: auto;
  align-items: center;
  font-size: 1.3rem;

  @include pad {
    text-align: start;
  }

  @include web {
    white-space: wrap;
    flex-direction: row;
  }


}




.time_big {
  text-align: center;
  font-size: 3.5rem;
  font-weight: 600;
  margin-top: -1rem;
}


.time_stop {
  border-bottom: 0px;
  font-size: 1.5rem;
  text-align: center;
  padding: 0;
  margin: 0
}



.update_warp {
  white-space: nowrap !important;
}



.title {
  border-bottom: 0px;
}
</style>