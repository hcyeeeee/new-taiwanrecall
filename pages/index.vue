<script setup>
import { ref, computed } from "vue";
import { useAsyncData } from "#app";
import { useRouter } from "vue-router";
let timeIntervalId = null;
const currentTime = ref('');
const getTimestamp = () => Math.floor(Date.now() / (1000 * 60));
const { data, error } = useAsyncData("dabaman", () =>
  $fetch("https://www.ftvnews.com.tw/topics/taiwanrecall/dabaman.json?v=3")
);
if (error.value) {
  console.error("Error fetching data:", error.value);
}

const activeTab = ref(0);
const regions = [
  { name: "北部地區", cityNos: ["17", "1", "2", "3", "4", "5", "6"] },
  { name: "中部地區", cityNos: ["7", "8", "9", "10", "11"] },
  { name: "南部地區", cityNos: ["12", "14", "15"] },
  { name: "東部地區", cityNos: ["18", "19"] },
  { name: "離島地區", cityNos: [] },
  { name: "原住民選區", cityNos: ["23", "24"] },
];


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
      area.tickets.some((cand) => cand.baname && cand.baname.trim() !== "" && cand.status !== "宣布取消" && cand.status !== "未送件")
    )
  );
});
// 追蹤選中的城市
const selectedCity = ref(null);

// 顯示該城市的候選人列表
const showCityCandidates = (city) => {
  selectedCity.value = city;

};

// 返回城市列表
const goBack = () => {
  selectedCity.value = null;
};



const router = useRouter();
const goToCandidatePage = (baurl) => {
  if (baurl) {
    router.push(`/list/${encodeURIComponent(baurl)}`);

  }
};

const restrictedCities = ["嘉義市", "嘉義縣", "澎湖縣", "屏東縣", "金門縣", "連江縣"];

const isRestrictedCity = (cityName) => {
  return restrictedCities.includes(cityName);
};

const iframeSrc = ref('https://www.canva.com/design/DAGqgEYcxYw/HtY3n0vtQrigFiXk0go_FQ/view?embed')
const iframeRef = ref(null)



</script>

<template>
  <div class="all">


    <!-- 投票總覽end（方形） -->
    <!-- <votedate /> -->
    <!-- canva iframe embaded -->
    <div>
      <div class="titleout">
        <h2 class="title">罷免投票結果</h2>
      </div>

    </div>
    <!-- canva iframe embaded end -->
    <div class="iframe_layout">
      <div style="position: relative; width: 100%; height: 0; padding-top: 100.0000%;
 padding-bottom: 0; box-shadow: 0 2px 8px 0 rgba(63,69,81,0.16); margin-top: 1.6em; margin-bottom: 0.9em; overflow: hidden;
 border-radius: 8px; will-change: transform;">
        <iframe ref="iframeRef" loading="lazy"
          style="position: absolute; width: 100%; height: 100%; top: 0; left: 0; border: none; padding: 0; margin: 0;"
          :src="iframeSrc" allowfullscreen allow="fullscreen">
        </iframe>
      </div>
      <div style="position: relative;margin: auto; width: 100%; height: 0; padding-top: 100.0000%;
 padding-bottom: 0;  margin-top: 1.6em; margin-bottom: 0.9em; overflow: hidden;
 will-change: transform;">

        <iframe loading="lazy"
          style="position: absolute; width: 100%; height: 100%; top: 0; left: 0; border: none; padding: 0;margin: 0;"
          src="https://www.canva.com/design/DAGpd5ZO69Q/NCuRjrkNvu2doU6dh5--6A/view?embed"
          allowfullscreen="allowfullscreen" allow="fullscreen">
        </iframe>
      </div>
    </div>

    <!-- 罷免投票日 -->
    <voteresult />
    <!-- 罷免投票日end -->

    <div class=" titleout">
      <h2 class="title">8/23 罷免開票區</h2>
    </div>
    <div class="timerlayout">
      <span class="fake"></span>
      <span>*計票結果以中選會公告為準<br>同意票過罷免門檻且大於不同意票者，罷免案即通過(通過門檻者底色變黃色)</span>
      <span class="timer">{{ currentTime }}</span>
    </div>
    <!-- 投票總覽（方形） -->
    <votelist2 />
    <!-- 全台各地罷免活動列表 -->
    <div class=" titleout">
      <h2 class="title">全台各地罷免活動列表</h2>
    </div>
    <br>
    <div>
      <div v-if="!selectedCity" class="tab-layout">
        <div class="tab-menu" v-if="!selectedCity">
          <h3 v-for="(tab, index) in regions" :key="index" :class="{ active: activeTab === index }"
            @click="activeTab = index">
            {{ tab.name }}
          </h3>
        </div>
        <div v-if="filteredData.length" class="tab-content">
          <div class="regionzone">
            <div class="tab-menu-left-layout">
              <div v-for="(ya, cityIndex) in filteredData" :key="cityIndex" @click="showCityCandidates(ya)">
                <div class="tab-menu-left" :class="{ 'disabled': isRestrictedCity(ya.cityName) }">
                  <h2>{{ ya.cityName }}</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="tab-content">
          <h2 style="margin: auto;"> 無罷免案成案</h2>
        </div>

      </div>
      <!-- 📌 當選擇了城市時，顯示該城市的選舉人列表 -->
      <div v-else class="cityzone">
        <div>
          <div @click="goBack" style="margin:.5rem auto; font-size: 1.2rem; cursor: pointer; font-weight: 500;">〈 回列表
          </div>
          <div class="mapout">
            <div style="height: fit-content;">
              <img class="map"
                :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/zone/' + selectedCity.cityName + '.png'">
            </div>
          </div>
        </div>

        <div class="peoplelist">
          <h2>{{ selectedCity.cityName }} </h2>
          <div class="titleitem">
            <div>選區</div>
            <div class="canditem">姓名</div>
            <div>罷免活動</div>
          </div>
          <div class="cityitemout">
            <div v-for="(area, areaIndex) in selectedCity.areas" :key="areaIndex">
              <div v-for="(cand, candIndex) in area.tickets" :key="candIndex" class="cityitem"
                v-show="cand.baurl && cand.status !== '未送件'" @click="goToCandidatePage(cand.baurl)">
                <div class="arealink" :class="{ 'disabled': cand.status === '未送件' }">
                  <div> {{ area.areaName }}</div>

                  <div class="canditem">
                    <img class="partyicon"
                      :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + cand.party + '.png'"
                      :alt="cand.party" />
                    {{ cand.candName }}

                  </div>
                  <div v-if="cand.baname" class="baname">
                    {{ cand.baname }}
                  </div>
                  <div v-else class="baname">
                    罷免{{ cand.candName }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <br>
    <!-- 全台各地罷免活動列表end -->
    <!-- 罷免懶人包 -->
    <div class="titleout">
      <h2 class="title">罷免懶人包</h2>
    </div>
    <div>
      <NuxtLink to="/QA" class="QAzone">
        <img class="QAimg" src="https://www.ftvnews.com.tw/topics/taiwanrecall/img/QA/QA2.png">
        <div style="position: relative; width: 100%; height: 0; padding-top: 125.0000%;
 padding-bottom: 0; box-shadow: 0 2px 8px 0 rgba(63,69,81,0.16);  overflow: hidden;
 border-radius: 8px; will-change: transform;">
          <iframe loading="lazy"
            style="position: absolute; width: 100%; height: 100%; top: 0; left: 0; border: none; padding: 0;margin: 0;"
            src="https://www.canva.com/design/DAGutgBuF0E/I2Alm8AyDokkhc36sx6Pbg/view?embed"
            allowfullscreen="allowfullscreen" allow="fullscreen">
          </iframe>
        </div>
      </NuxtLink>


    </div>
    <!-- 罷免懶人包end -->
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
  @media (min-width: 1420px) {
    @content;
  }
}

span {

  line-height: 150%;
  font-size: .8rem;



  @include pad {
    font-size: 1.1rem;
  }
}

.votedate_layout {
  display: flex;
  justify-content: space-around;
  gap: 1rem;
  width: 95%;
  margin: auto;
  margin-bottom: 6rem;

  .votedate_layout_item {
    width: 200px;
  }

  .votedate_layout_top {

    background: FFDDBE;
    background: linear-gradient(0deg, #ffddbe 0%, rgba(255, 221, 190, 1) 68%, transparent 68%);
    position: relative;


    img {
      width: 200px;
    }


    .time {
      background: orange;
      position: absolute;
      bottom: 0rem;
      right: 0;
      font-size: 1.5rem;
      font-weight: 500;
      padding: 0.5rem 1rem;
    }
  }

  .votedate_layout_bottom {
    background: #ffddbe;
    border: 5px solid orange;
    border-radius: 0 0 10px 10px;
    display: flex;
    flex-direction: column;


    .party {
      width: 30px;
      display: flex;
    }

    .name {
      display: flex;
      justify-content: start;
      align-items: center;
      font-size: 1.5rem;
      font-weight: 500;

    }

    .zone {
      border-top: 1px solid black;
      display: flex;
      justify-content: end;
      align-items: center;
    }

  }


}



.iframe_layout {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
  width: 95%;
  margin: auto;

  @include pad {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}


.iframe_layout_full {
  display: flex;


  margin: auto;
  max-width: 1500px;
}


.QAzone {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  width: 95%;
  margin: 2rem auto;

  @include pad {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }


  img {
    width: 100%;
    box-shadow: 0 2px 8px 0 rgba(63, 69, 81, 0.16);
  }
}

.openbtn {
  border: 2px solid #FFBA6C;
  background: orange;
  color: white;
  font-size: 1.5rem;
  padding: .3rem;
  border-radius: 8px;
  margin: 1rem auto;
  width: 200px;
  font-weight: 500;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;


  &:hover {
    color: black;
    background-color: #FFDDBE;
    border: 5px solid #D9D9D9;
  }
}


/* 收合樣式（灰色背景） */
.collapsed {
  color: white;
  background-color: #DA8D00;
  border: 5px solid #FFBA6C;

  &::after {

    content: url("../assets/angle-open.png");
    margin-top: .5rem;
    margin-left: .5rem;
  }
}

/* 展開樣式（淡藍背景） */
.expanded {


  &::after {

    content: url("../assets/angle-close.png");
    margin-top: .5rem;
    margin-left: .5rem;
  }
}


.cityzone {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding-top: 4rem;

  .peoplelist {
    background: white;
    border: 4px solid rgb(230, 120, 3);
    border-radius: 15px;
    height: 300px;
    overflow: hidden;

    @include pad {
      margin-top: 2.2rem;
      height: 350px;
    }

    @include web {
      height: 420px;
    }
  }

}


.cityitemout {

  overflow-y: scroll;
  max-height: 230px;

  @include phone {
    overflow-x: none;
    overflow-y: scroll;
    max-height: 270px;
  }

  @include web {
    overflow-x: none;
    overflow-y: scroll;
    max-height: 320px;
  }
}

.map {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.activities {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin: auto;
  margin-bottom: 1rem;
  width: 95%;
}

.activitiesout {
  display: none;

  @include phone {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    margin: .5rem auto;
  }
}

.baname {
  background: #e58d00;
  border: 1px solid black;
  color: white;
  border-radius: 100px;
  padding: 0.5rem;
  text-decoration: unset;
  box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.2) 0px 0px 0px 0px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset;
  width: -moz-fit-content;
  width: fit-content;
  white-space: nowrap;
  font-size: 1.2rem;


  @include phone {
    padding: 0.5rem .8rem;
  }
}

.tab-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 90%;
  background: white;
  margin: auto;
  border: 4px solid rgba(230, 120, 3, 1);
  border-radius: 20px;
  min-height: 280px;

  @include phone {
    grid-template-columns: 1fr 2fr;

  }


  @include pad {
    grid-template-columns: 1fr 3fr;
    min-height: 380px;
    width: 95%;
  }

  .tab-menu {
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: rgba(255, 255, 255, 0.83);
    border-radius: 10px;
    width: fit-content;
    width: 100%;
    border-radius: 15px 0 0 15px;
    padding: 0rem;
    background: #e67805;

    @include pad {
      padding: 1rem 0 0 1rem;
    }


    h3 {
      cursor: pointer;
      transition: background-color 0.3s ease, color 0.3s ease;
      color: black;
      background: #e67804;
      width: fit-content;
      cursor: pointer;
      width: 100%;
      font-weight: 500;
      color: white;
      font-size: 1.4rem;
      height: 100%;
      text-align: center;
      align-items: center;
      display: flex;
      justify-content: center;
      border-radius: 10px 0 0 10px;


      &:hover {
        background: #ffb53680;
      }

      &:active {
        background: #ffffff;
        color: #000000;
      }

    }
  }

  .tab-content {
    padding: .5rem 0;
    display: flex;
    width: 100%;
    max-height: 300px;
    overflow-y: scroll;

    @include phone {
      padding: 1rem;
      max-height: none;

      height: 480px;
      overflow-y: hidden;
    }


    .tab-menu-left-layout {

      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
      max-width: 1500px;
      width: 100%;
      margin: auto;
      align-items: center;

      grid-template-columns: 1fr 1fr;

      @include phone {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 2rem;
        width: 90%;
        display: flex;
      }

      @include pad {
        grid-template-columns: 1fr 1fr 1fr 1fr;
        width: 95%;
        display: flex;
      }

      @include web {
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
        width: 95%;
        display: flex;
      }

      .tab-menu-left {
        border-right: 8px solid #DA8600;
        border-bottom: 8px solid #DA8600;
        border-radius: 20px;
        background-image: radial-gradient(#FFDDBE 0%, #FFF9F2 47%, #FFDDBE 100%);
        aspect-ratio: 3/1;
        width: 120px;
        margin: auto;
        box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;

        @include phone {
          width: 100%;
          width: 150px;
          aspect-ratio: 1/1;
        }

        @include pad {
          width: 100%;
          width: 160px;
          aspect-ratio: 1/1;
        }


        @include web {
          width: 100%;
          width: 200px;
          aspect-ratio: 1/1;
        }
      }
    }
  }

}

.arealink {
  text-decoration: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1rem;
  color: rgb(27, 27, 27);
  width: 100%;
}


.all {
  max-width: 1600px;
  margin: 1rem auto;
  overflow: hidden !important;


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





  span {
    color: rgba(0, 0, 0, 0.6);
    margin: 1rem auto;
    width: fit-content;
    text-align: center;
    width: 80%;
    margin: auto;

    @include pad {
      width: 90%;
    }
  }


  .regionzone {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 95%;
    margin: auto;

    li {
      background: #FFDDBE;
      text-align: center;
      display: flex;
    }
  }





}




.active {
  color: yellow;
  background: rgb(255, 255, 255) !important;
  color: rgb(0, 0, 0) !important;
}



.cityzone {
  display: block;
  flex-direction: column;
  height: fit-content;
  gap: 1rem;
  padding: .5rem;



  @include phone {}

  .cityitem {
    display: flex;
    gap: 1rem;
    background: #ffbb6d9d;
    border-radius: 10px;
    padding: 1rem .5rem;
    margin: auto;
    justify-content: space-around;
    align-items: center;
    margin-bottom: .8rem;
    font-weight: 500;
    cursor: pointer;

    div {
      font-size: 1.1rem;

      @include pad {
        font-size: 1.2rem;

      }

      &:first-child {
        max-width: 50px;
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


      }

      &:nth-child(3) {
        max-width: 100%;
        font-size: .9rem;
        text-align: center;
        line-height: 130%;
        width: 200px;
        max-width: 100px;
        white-space: wrap;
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
      max-width: 33%;
      text-decoration: unset;
      box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.2) 0px 0px 0px 0px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset;
      width: fit-content;

      div {
        align-items: center;
        font-size: .9rem;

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
  margin: 1rem auto;

  &::before {
    content: url("/assets/textbg4.png");

  }

  &::after {
    content: url("/assets/textbg4.png");
  }


  @include phone {

    &::before {
      content: url("/assets/textbg4.png");
    }

    &::after {
      content: url("/assets/textbg4.png");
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

.cityzone {
  display: grid;
  grid-template-columns: 1fr;
  width: 90%;
  margin: auto;

  @include pad {
    width: 95%;
    grid-template-columns: 1fr 1fr;
  }
}


.mapout {
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: 20px;
  border: 4px solid rgba(230, 120, 3, 1);


  img {
    border-radius: 15px;
    height: 220px;
    object-fit: cover;

    @include phone {
      height: 350px;
    }

    @include web {
      height: 420px;
    }
  }
}

.button1 {
  color: white !important;

}

.videobox {
  position: relative;
  width: 100%;
  height: 0;
  // padding-bottom: 56.25%;
  padding-bottom: 44%;


  @include phone {
    padding-bottom: 44%;
    width: 100%;
    margin: auto;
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
  width: 100%;
  height: 0;
  // padding-bottom: 56.25%;
  padding-bottom: 195%;

}

.videobox2 iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 10px;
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


.disabled {
  background: rgb(200, 200, 200) !important;
  box-shadow: rgba(62, 62, 62, 0.15) 1.95px 1.95px 2.6px !important;
  border-right: 8px solid #656565 !important;
  border-bottom: 8px solid #656565 !important;
}

.timerlayout {
  display: grid;
  grid-template-columns: 1fr;
  margin: 1rem auto 1rem;

  @include pad {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
  }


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
</style>