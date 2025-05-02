//json資料
<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useAsyncData } from "#app";
const { data, error, refresh } = useAsyncData("dabaman", () =>
  $fetch("https://www.ftvnews.com.tw/topics/taiwanrecall/dabaman.json?v=2")
);



if (error.value) {
  console.error("Error fetching data:", error.value);
}

const activeTab = ref(0); // 🔵 設為 -1 代表顯示所有地區

const regions = [
  { name: "全部地區", cityNos: ["17", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "20", "18", "19", "21", "22", "23", "24"] },
  { name: "北部地區", cityNos: ["17", "1", "2", "3", "4", "5", "6"] },
  { name: "中部地區", cityNos: ["7", "8", "9", "10", "11"] },
  { name: "南部地區", cityNos: ["12", "13", "14", "15", "16", "20"] },
  { name: "東部地區", cityNos: ["18", "19", "20"] },
  { name: "離島地區", cityNos: ["21", "22"] },
  { name: "原住民選區", cityNos: ["23", "24"] },
];

const isMobile = ref(true);

const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768;
};


onMounted(() => {
  isMobile.value = window.innerWidth < 768;
  window.addEventListener("resize", checkScreenSize);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", checkScreenSize);

});


// 🔵 計算要顯示的地區
const filteredData = computed(() => {
  if (!data.value?.T2?.detail) return [];
  let result = [];

  if (activeTab.value === -1) {
    result = data.value.T2.detail;
  } else {
    result = data.value.T2.detail.filter((ya) =>
      regions[activeTab.value].cityNos.includes(ya.cityNo)
    );
  }

  // 🔴 進一步篩選，只保留有 cand.baname 的區域
  return result.filter((ya) =>
    ya.areas.some((area) =>
      area.tickets.some((cand) => cand.baname && cand.baname.trim() !== "")
    )
  );
});

const getStatusClass = (status) => {
  if (status.includes("審查")) return "text-black";
  if (status.includes("補件")) return "text-orange-500";
  if (status.includes("連署")) return "text-red";
  if (status.includes("未送件")) return "text-gray";
  if (status.includes("宣布取消")) return "text-gray";
  if (status.includes("罷免失敗")) return "text-gray";
  if (status.includes("罷免案成立")) return "text-red";
  if (status.includes("罷免成功")) return "text-red";
  return "";
};


import { useRouter } from "vue-router";
const router = useRouter();

// 進入候選人詳細頁面
const goToCandidatePage = (baurl) => {
  if (baurl) {
    router.push(`/list/${encodeURIComponent(baurl)}`);

  }
};
useHead({
  title: "2025大罷免時代 全台連署資訊｜罷免名單、門檻看這裡",
  meta: [
    { property: "og:title", content: "2025大罷免時代 全台罷免、連署資訊｜罷免名單、門檻看這裡" },
    {
      property: "og:url",
      content: "https://www.ftvnews.com.tw/topics/taiwanrecall/list"
    },

    {
      property: "og:image",
      content: "https://www.ftvnews.com.tw/topics/taiwanrecall/meta.jpg",
    },
    { name: "description", content: "藍白兩黨強推爭議法案引爆民怨，全台進入大罷免時代。如何罷免立委？罷免門檻、連署程序是否合規？即時掌握全台罷免網站、連署進度與最新進展，民視新聞為您持續報導。" },
    {
      property: "og:description",
      content: "藍白兩黨強推爭議法案引爆民怨，全台進入大罷免時代。如何罷免立委？罷免門檻、連署程序是否合規？即時掌握全台罷免網站、連署進度與最新進展，民視新聞為您持續報導。",
    },
  ],
  link: [
    {
      rel: "canonical",
      href: "https://www.ftvnews.com.tw/topics/taiwanrecall/list", // 標準網址
    }
  ]
});
</script>

<template>
  <div class="all">
    <div class="titleout">
      <h1 class="title">2025全台大罷免清單</h1>
    </div>
    <span>2025全台大罷免第二階段陸續進行中，請持續鎖定民視新聞網！</span>
    <span>*連結更新請私訊
      <a href="http://m.me/FTVNews53" target="_blank">民視新聞粉專</a>
    </span>

    <!-- 🔵 手機版下拉選單 -->
    <div class="tab-menu" v-if="isMobile">
      <select v-model="activeTab">
        <option value="-1" disabled selected>請選擇地區</option>
        <option v-for="(tab, index) in regions" :key="index" :value="index">
          {{ tab.name }}
        </option>
      </select>
    </div>

    <!-- 🔵 電腦版標籤選單 -->
    <div class="tab-menu" v-else>
      <h3 v-for="(tab, index) in regions" :key="index" :class="{ active: activeTab === index }"
        @click="activeTab = index">
        {{ tab.name }}
      </h3>
    </div>


    <div v-if="filteredData.length">
      <div class="regionzone">
        <!-- <h2 v-if="activeTab !== -1">{{ regions[activeTab].name }}</h2> -->
        <div class="out22">
          <div class="out" v-for="(ya, cityIndex) in filteredData" :key="cityIndex">
            <div>
              <h2>{{ ya.cityName }}</h2>
              <div>
                <div class="titleitem">
                  <div>進度</div>
                  <div class="canditem">姓名</div>
                  <div class="baname">罷免活動</div>
                </div>
              </div>
            </div>
            <div class="cityzone" v-if="ya.areas.length">
              <div v-for="(area, areaIndex) in ya.areas" :key="areaIndex">
                <div v-for="(cand, candIndex) in area.tickets" :key="candIndex">
                  <!-- 如果有url的資料 -->
                  <div v-if="cand.baurl">

                    <!-- 如果有balink的資料 -->
                    <div v-if="cand.status !== '未送件' && cand.status !== '宣布取消'" :href="cand.balink" target="_blank"
                      class="arealink cityitem">
                      <div style="display: flex; justify-content: center;  width: 90px;  text-align: center;"
                        :class="getStatusClass(cand.status)" @click="goToCandidatePage(cand.baurl)">
                        {{ cand.status }}
                      </div>
                      <div class="canditem"
                        style="display: flex; justify-content: center; width: 60px;text-align: center;">
                        <img class="partyicon"
                          :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + cand.party + '.png'"
                          :alt="cand.party" />
                        {{ cand.candName }}
                      </div>
                      <li v-if="cand.baname" class="baname" @click="goToCandidatePage(cand.baurl)">
                        <div style="width: 70px;text-align: center; font-size: 14px;">{{ cand.baname }}
                        </div>
                      </li>
                      <li v-else class="baname" @click="goToCandidatePage(cand.baurl)">
                        <div style="width: 70px;text-align: center; font-size: 14px; ">罷免{{ cand.candName }}</div>
                      </li>
                    </div>

                    <!-- 如果沒有balink的資料 -->
                    <div v-else target="_blank" class="arealink cityitem" style="background: lightgray; cursor: unset;">
                      <div :class="getStatusClass(cand.status)"
                        style="display: flex; justify-content: center; width: 90px;  text-align: center;"> {{
                          cand.status }}</div>
                      <div class="canditem"
                        style="display: flex; justify-content: center; width: 60px;text-align: center;">
                        <img class="partyicon"
                          :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + cand.party + '.png'"
                          :alt="cand.party" />
                        {{ cand.candName }}
                      </div>
                      <div class="baname" style="background:#7F7F7F; font-size: 13px; width: 70px;">
                        暫無發現 <br>連署社群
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

.disabled {
  pointer-events: none;
  /* 禁用點擊 */
  opacity: 0.6;
  /* 讓視覺上顯示不可點擊 */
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


.pink {
  display: flex;
  white-space: nowrap;
  gap: 1rem;
}

.arealink {
  text-decoration: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1rem;
  color: rgb(27, 27, 27);
  width: 100%;
  cursor: pointer;
}


.all {
  max-width: 1600px;
  margin: 1rem auto;
  overflow: hidden !important;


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
    width: 90%;
    justify-content: center;
  }


  .regionzone {
    display: flex;
    flex-direction: column;
    justify-content: center;

    li {
      background: #FFDDBE;
      text-align: center;
      display: flex;
    }
  }

  .out22 {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2rem;
    max-width: 1500px;
    width: 90%;
    margin: auto;

    @include phone {
      display: grid;
      grid-template-columns: 1fr 1fr;
      width: 90%;
    }

    @include pad {
      grid-template-columns: 1fr 1fr 1fr;
      width: 95%;
    }

    @include web {
      grid-template-columns: 1fr 1fr 1fr 1fr;
      width: 95%;
    }
  }



}




.active {
  color: yellow;
}

.out {
  border: 5px solid #FFBA6C;
  border-radius: 20px;
  background: white;
  width: 100%;
  margin: auto;
  box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;

  // @include phone {
  //   width: 45%;
  // }

  // @include pad {
  //   width: calc(100%/3);
  // }
}

.cityzone {
  display: block;
  flex-direction: column;
  height: fit-content;
  overflow-y: scroll;
  gap: 1rem;
  padding: .5rem;
  max-height: 180px;


  @include phone {
    height: 300px;
    max-height: 240px
  }

  .cityitem {
    display: flex;
    gap: 0rem;
    background: #ffbb6d9d;
    border-radius: 10px;
    padding: .5rem;
    margin: auto;
    justify-content: space-between;
    align-items: center;
    margin-bottom: .8rem;
    font-weight: 500;
    width: 95%;
    min-height: 50px;

    div {
      font-size: 1rem;

      @include pad {
        font-size: 1.1rem;

      }

      &:first-child {

        line-height: 150%;
        text-align: center;

        @include pad {}
      }

      &:nth-child(2) {


        white-space: nowrap;


      }

      &:nth-child(3) {

        font-size: .9rem;
        text-align: center;
        line-height: 130%;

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
      text-decoration: unset;
      box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.2) 0px 0px 0px 0px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset;
      width: fit-content;
      display: flex;
      justify-content: center;

      div {
        align-items: center;
        font-size: .9rem;
        justify-content: center;
        margin: auto;

        @include phone {

          font-size: 1rem;
        }
      }
    }
  }

  .canditem {
    display: flex;
    align-items: center;
    gap: 5px;
  }


}

.titleitem {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: .5rem;
  box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;
}

.partyicon {
  width: 20px;
  height: 20px;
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