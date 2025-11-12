<script setup>
import { ref, onMounted, computed, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute();
const baurl = decodeURIComponent(route.params.baurl);
const data = ref([]);
const activeTab = ref(0); // Google Sheets 資料
const getTimestamp = () => Math.floor(Date.now() / (1000 * 60)); // 每分鐘變一次



const fetchData = async () => {
  try {
    const timestamp = getTimestamp();
    const response = await fetch(
      //'https://sheets.googleapis.com/v4/spreadsheets/1vyoO850W6eMb1OGqDZStqF0O7DreearKz2rTylJzTR0/values/罷免團體相關資料?alt=json&key=AIzaSyDEY0QH70TcZ8sMC6UXTtfZBvE7we-kyt8'
      `https://www.ftvnews.com.tw/topics/dabaman/google.json?v=21&t=${timestamp}`
    );
    const json = await response.json();
    data.value = json.values.slice(5);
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
    const district = row[2];  // 「區」
    const city = row[3];      // 「市」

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
  setInterval(fetchData, 600000); //10分鐘一次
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
    <div class="timerlayout">
      <span>*計票結果以中選會公告為準<br>同意票過罷免門檻且大於不同意票者，罷免案即通過(通過門檻者底色變黃色)</span>
    </div>
    <votelist />
    <div class="titleout">
      <h2 class="title">罷免進度及資訊</h2>
    </div>
    <div class="listdata ">
      <div v-for="(districts, city) in filteredData" :key="city">
        <div v-for="(rows, district) in districts" :key="district">
          <div v-for="(row, rowIndex) in rows" :key="'row-' + rowIndex" v-show="row[12] == baurl">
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
                          :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[5] + '.jpg?v=31'">
                        <img v-else class="profile"
                          :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/無圖霸團.png'">
                        <div v-if="row[31]">

                          <div class="time_stop " style=" font-size:2rem; font-weight: 500;">
                            罷免投票日{{ row[31] }}
                          </div>
                        </div>
                        <div class="progress-pic-style">
                          <img :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[0] + '.png'">
                          <h3>
                            {{ row[0] }}
                          </h3>
                        </div>
                      </div>
                      <div class=" profile_layout_right ">
                        <div class=" orange-bg ">
                          <div class=" margin1">
                            <h3> 被罷免人：{{ row[5] }}</h3>
                            <h3 class="font-small"> 選區：{{ row[3] }}{{ row[4] }}</h3>
                            <h3 class="font-small" v-if="row[26]"> ({{ row[26] }})</h3>

                          </div>
                        </div>
                        <div class="number_layout orange-bg">
                          <div class="number ">
                            <h3 class="margin1">各階段罷免門檻（人數）</h3>

                            <div class="bgout">
                              <div class=" bg1">提議人數1%：{{ row[23] }}｜二階連署數10％：{{ row[24] }}｜罷免案投票：{{ row[25]
                              }}</div>
                              <div class=" bg1">
                                一階連署遞交數：<span style="font-size: 1.4rem;">{{ row[19]
                                  }}</span>
                                <br>
                                二階連署數：<span style="font-size: 1.4rem;">{{ row[20]
                                }}</span>
                                <br>
                                <span v-if="row[21]" style="color: red;"> 收件進度
                                  <span style="font-size: 1.4rem;color: red;">
                                    {{ row[22] }}</span></span>
                              </div>
                              <span v-if="row[21]" class="updatetime"> (更新日期：{{
                                row[21] }})</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="layout_candidatedata_down ">
                  <div class="layout_candidatedata_down_border1 orange-bg">
                    <h2> 領銜人</h2>
                    <div class=" layout_candidatedata_down_border2_up">
                      <div>
                        <div v-if="row[18] !== 'FALSE'">
                          <img class="profile"
                            :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + row[17] + '.jpg'">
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
                  </div>
                  <div class="layout_candidatedata_down_border1 orange-bg">
                    <h2 v-if="row[8]"> {{ row[8] }}</h2>
                    <h2 v-else> 罷免{{ row[5] }}</h2>
                    <div> {{ row[10] }} </div>
                  </div>
                  <div class="layout_candidatedata_down_border1 orange-bg">
                    <h2> 罷免相關資訊 </h2>
                    <div>●選區：{{ row[3] }} {{ row[4] }} </div>
                    <div>●寄件地址：{{ row[14] }}</div>
                    <span style="font-size: 1rem;color:#D64937;">※最新罷免資訊以罷免團體官方公告為準</span>
                  </div>




                </div>
                <div class="layout_candidatedata_down_border2">

                  <h2> 罷免理由 </h2>
                  <div class="content">
                    <div v-html="formatText(row[11])"></div>
                    <br>
                    <span style="font-size: 1rem;color:#D64937;">
                      ※上列罷免理由為罷免團體網站及宣傳內容，最終版以成案後的中選會公告為準。
                    </span>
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

              <div class="infogram_img">
                <img :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/infogram/' + row[5] + '.jpg?v=21'">
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
    <News />
    <Footer />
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


.bgout {
  display: grid;
  grid-template-columns: 1fr;
  width: 100%;

  gap: 1rem;

  @include pad {}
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
  background: #ffffff;
  border-top: 5px solid #DA8600;
  width: 100%;
  height: 100%;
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
    width: 95%;
  }
}



.listdata {
  font-size: 1.2rem;
}

.profile {

  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  @include phone {
    max-width: 300px;
  }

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
  }


  .profile_layout_right {

    display: flex;
    flex-direction: column;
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
    gap: 0.5rem;
    flex-direction: column;
    max-width: 1500px;
    background: white;
    border-radius: 8px;
    justify-content: center;
    margin: auto;
    background: #FFDDBE;
    border-radius: 15px;
    box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;

    .layout_candidatedata_up {
      .layout_candidatedata_up_inner {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: start;
        margin: auto;
        width: 95%;
        text-align: justify;

        @include pad {
          flex-direction: row;
          display: grid;
          grid-template-columns: 1fr;
        }

        img {
          margin: 0 auto;
          width: 100%;
          border-radius: 1000px;
        }

        h3 {
          font-size: 1.4rem;
          font-weight: 500;
          line-height: 150%;
          margin: .3rem auto;


          @include pad {
            font-size: 1.6rem;
            text-align: center;
            margin: 1rem auto;
            width: fit-content;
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
    gap: 1rem;
    width: 95%;
    justify-content: center;
    margin: auto;

    @include pad {
      flex-direction: row;
      display: grid;
      grid-template-columns: 1fr 2fr 1fr;
      gap: 1rem;
    }

    .layout_candidatedata_down_border1 {



      div {
        display: flex;
        margin: auto;
        line-height: 150%;
        font-size: 1.1rem;
        flex-direction: column;
        width: 95%;
        justify-content: center;
        align-items: center;
        font-size: 1.1rem;
        text-align: justify;

        @include phone {
          font-size: 1.2rem;

        }

        img {
          display: flex;
          justify-content: center;
          border-radius: 100px;
          object-fit: cover;
          aspect-ratio: 1/1;
          max-width: 150px;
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


.layout_candidatedata_down_border2 {
  display: flex;
  flex-direction: column;
  margin: 1rem auto;
  background: white;
  border-top: 8px solid #DA8600;
  width: 95%;

  @include phone {
    margin: 1rem auto;
    width: 95%;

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
    cursor: pointer;
  }


  a {
    color: white;
    white-space: wrap;
  }

  .button1 {
    font-weight: 600;
    background-color: #DA8600;
    color: white;
    box-shadow: rgba(0, 0, 0, 0.5) 3px 3px 3px;
  }

  .button2 {
    font-weight: 600;
    color: #DA8600;
    background-color: white;
    box-shadow: rgba(0, 0, 0, 0.5) 3px 3px 3px;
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
  text-align: center;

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
  font-size: 1.3rem;
  margin: auto;
  margin-bottom: 1rem;
  border-bottom: 1px solid black;
  font-weight: 600;
}

.updatetime {
  color: rgb(174, 174, 174) !important;
  display: flex;
  justify-content: end;
  width: 100%;
  font-size: .9rem;
}

h1 {
  font-size: 1.5rem;
  width: fit-content;
  margin: 1rem auto;
  padding: .2rem .5rem;

  @include phone {
    font-size: 2rem;
  }

  @include pad {
    font-size: 2.5rem;
  }

}

.number-size {
  font-size: 2rem;
}

.number {

  width: 100%;

}

.font-small {
  font-size: 1.2rem !important;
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
  line-height: 150%;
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

.bg1 {
  padding: 1rem;
  background: #ffeddc;
}


.progress-pic-style {
  display: flex;
  flex-direction: column;

}



.timerlayout {
  display: grid;
  grid-template-columns: 1fr;
  margin: 1rem auto 1rem;



  .fake {
    display: none;

    @include pad {
      display: grid;

    }
  }

  .timer {
    font-weight: 600;
    font-size: 1.2rem;
    margin-top: .5rem;

    @include pad {
      display: grid;
      margin-top: 1rem;
    }
  }
}

span {
  color: rgba(0, 0, 0, 0.6);
  margin: 1rem auto;
  width: fit-content;
  text-align: center;
  width: 80%;
  margin: auto;
  line-height: 150%;
  font-size: .9rem;

  @include pad {
    width: 90%;
    font-size: .8rem;
  }
}

.content {

  width: 95%;
  margin: auto;
  padding-bottom: 1rem;
  font-size: 1.1rem;
  text-align: justify;

  @include pad {
    font-size: 1.2rem;
  }
}
</style>