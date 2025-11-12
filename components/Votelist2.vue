<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import CountUp from 'vue-countup-v3';
const data = ref(null);
const error = ref('');
const loading = ref(true);
let intervalId = null;


const currentTime = ref('');
const getTimestamp = () => Math.floor(Date.now() / (1000 * 60));
const fetchData = async () => {
  const timestamp = getTimestamp();
  const url = `https://www.ftvnews.com.tw/topics/taiwanrecall/final.json`;
  //const url = `https://melect-api.ftvnews.com.tw/tickets/ftvelect.json?t=${timestamp}`;
  try {
    const res = await fetch(url);
    const json = await res.json();
    if (json.error) {
      error.value = json.error;
    } else {
      data.value = json;
    }
  } catch (err) {
    error.value = '前端錯誤：資料抓不到';
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const formatToWan = (num) => {
  if (!num) return '0';
  const n = Number(num);
  if (isNaN(n)) return num;
  if (n < 10000) return n.toString();
  const wan = Math.floor(n / 10000);
  const rest = n % 10000;
  return `${wan}萬${rest.toString().padStart(4, '0')}`;
};

const statusClass = (val) => {
  if (val === 'Y') return 'status-pass'
  if (val === 'N') return 'status-fail'
  return 'status-empty'
}
const agreeClass = (agree, threshold) => {
  return agree >= threshold ? 'number-pass' : ''
}

const disagreeClass = (disagree, threshold) => {
  return disagree >= threshold ? 'number-fail' : ''
}


const bamanurl = [
  {
    name: "游顥",
    url: "YUHAO",
  },
  {
    name: "馬文君",
    url: "MaWenChun",
  },
  {
    name: "江啟臣",
    url: "CHIANGCHICHEN",
  },
  {
    name: "楊瓊瓔",
    url: "YANGCHIUNGYING",
  },
  {
    name: "顏寬恒",
    url: "YenKuanHeng",
  },
  {
    name: "林思銘",
    url: "LINSZUMING",
  },
  {
    name: "羅明才",
    url: "Lomingtsai",
  },
  {
    name: "林沛祥",
    url: "LINPEIHSIANG",
  },
  {
    name: "王鴻薇",
    url: "wanghungwei",
  },
  {
    name: "李彥秀",
    url: "LEEYENHSIU",
  },
  {
    name: "羅智強",
    url: "LOCHIHCHIANG",
  },
  {
    name: "徐巧芯",
    url: "HSUCHIAOHSIN",
  },
  {
    name: "賴士葆",
    url: "LaiShyhBao",
  },
  {
    name: "洪孟楷",
    url: "HungMongKai",
  },
  {
    name: "葉元之",
    url: "YEHYUANCHIH",
  },
  {
    name: "張智倫",
    url: "ChangChihLun",
  },
  {
    name: "林德福",
    url: "LINTEFU",
  },
  {
    name: "羅明才",
    url: "Lomingtsai",
  },
  {
    name: "廖先翔",
    url: "LIAOHsienHsiang",
  },
  {
    name: "牛煦庭",
    url: "NIUHsuTing",
  },
  {
    name: "涂權吉",
    url: "TuChuanChi",
  },
  {
    name: "魯明哲",
    url: "LuMingChe",
  },
  {
    name: "萬美玲",
    url: "WanMeiLing",
  },
  {
    name: "呂玉玲",
    url: "LUYULING",
  },
  {
    name: "邱若華",
    url: "ChiuJoHua",
  },
  {
    name: "高虹安",
    url: "KaoHungAn",
  },
  {
    name: "鄭正鈐",
    url: "ChengChengChien",
  },
  {
    name: "林思銘",
    url: "LINSZUMING",
  },
  {
    name: "顏寬恒",
    url: "YenKuanHeng",
  },
  {
    name: "楊瓊瓔",
    url: "YANGCHIUNGYING",
  },
  {
    name: "廖偉翔",
    url: "LIAOWEIHSIANG",
  },
  {
    name: "黃健豪",
    url: "HUANGCHIENHAO",
  },
  {
    name: "羅廷瑋",
    url: "TingWeiLo",
  },
  {
    name: "江啟臣",
    url: "CHIANGCHICHEN",
  },
  {
    name: "丁學忠",
    url: "TINGHsuehChung",
  },
  {
    name: "馬文君",
    url: "MaWenChun",
  },
  {
    name: "游顥",
    url: "YUHAO",
  },
  {
    name: "傅崐萁",
    url: "FUKUNCHI",
  },
  {
    name: "黃建賓",
    url: "HuangChienPin",
  },
];

const getBamanUrl = (name) => {
  const item = bamanurl.find(i => i.name === name);
  return item ? item.url : '';
};

onMounted(() => {
  fetchData();
  setInterval(fetchData, 40000);
});

onBeforeUnmount(() => {
  clearInterval(intervalId);
});
</script>

<template>
  <div>
    <div v-if="data" class="area-block">
      <div v-for="area in data.T1.detail" :key="area.areaNo" class="area-block-inner">
        <div v-for="ticket in area.tickets" :key="ticket.candName" class="ticket-info"
          :class="statusClass(ticket.adptVictor)">
          <router-link :to="`/list/${getBamanUrl(ticket.candName)}`">
            <img :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/vote/vote' + ticket.candName + '.png?v=2'"
              :alt="ticket.candName" />
            <p class="status" :class="statusClass(ticket.adptVictor)">
              {{
                ticket.adptVictor === 'Y'
                  ? '罷免成功'
                  : ticket.adptVictor === 'N'
                    ? ''
                    : ''
              }}
            </p>
            <div class="flex-right">
              <div class="display-row-flex-center">
                <img v-if="ticket.candName == '高虹安'" class="party"
                  src="https://www.ftvnews.com.tw/topics/taiwanrecall/img/民眾黨.png" alt="">
                <img v-else class="party" src="https://www.ftvnews.com.tw/topics/taiwanrecall/img/國民黨.png" alt="">
                <h2 class="www">{{ ticket.candName }}</h2>
              </div>
              <br>
              <div class="ticket-layout">
                <div class="ticket-threshold">
                  {{ area.areaName }}｜
                  罷免門檻 {{ ticket.thresholdTks.toString().replace(/\B(?=(\d{4})+(?!\d))/g, '萬') }}
                </div>
                <div class="ticket-area agree">
                  <span>同意</span>
                  <count-up class="ticket-number" :class="[
                    agreeClass(ticket.agreeTks, ticket.thresholdTks),
                    ticket.adptVictor === 'Y' ? 'winner-mark' : ''
                  ]" :end-val="ticket.agreeTks" :duration="1.5" :formatting-fn="formatToWan" :key="ticket.agreeTks" />

                </div>
                <!-- 不同意票 -->
                <div class="ticket-area small">
                  <span>不同意</span>
                  <count-up class="ticket-number " :class="[
                    disagreeClass(ticket.disagreeTks, ticket.thresholdTks),
                    ticket.adptVictor === 'N' ? 'winner-mark' : ''
                  ]" :end-val="ticket.disagreeTks" :duration="1.5" :formatting-fn="formatToWan"
                    :key="ticket.disagreeTks" />

                </div>
              </div>
            </div>
          </router-link>
        </div>
      </div>
      <div class="area-block-inner">
        <div class="ticket-layout2">

          <div class="h2_layout">

            <h2 class="big">公投</h2>
            <h2>您是否同意第三核能發電廠經主管機關同意確認無安全疑慮後，繼續運轉？</h2>
          </div>
          <div class="">
            <div class="ticket-threshold">

              公投門檻 ｜ 500萬0523人
            </div>
            <div class="ticket-area agree ">
              同意
              <count-up class="ticket-number ticket-number2" :class="[
                { 'number-pass': data.T2.agreeTks > 5000523 },
                data.T2.adptVictor === 'Y' ? 'winner-mark' : ''
              ]" :end-val="data.T2.agreeTks" :duration="1.5" :formatting-fn="formatToWan" :key="data.T2.agreeTks" />
            </div>
            <div class="ticket-area small">
              不同意
              <count-up :class="[
                data.T2.adptVictor === 'N' ? 'winner-mark' : ''
              ]" class="ticket-number ticket-number2" :end-val="data.T2.disagreeTks" :duration="1.5"
                :formatting-fn="formatToWan" :key="data.T2.disagreeTks" />
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
@mixin miniphone {
  @media (min-width: 330px) {
    @content;
  }
}

@mixin phone {
  @media (min-width: 550px) {
    @content;
  }
}

@mixin pad {
  @media (min-width: 768px) {
    @content;
  }
}

@mixin web {
  @media (min-width: 1420px) {
    @content;
  }
}


a {
  display: flex;
}


.display-row-flex-center {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
}

.flex-right {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: end;
  padding: 1rem .5rem .5rem .5rem;
  margin: auto;
  max-width: 90%;

  @include phone {
    margin-left: -1rem;
  }
}

.area-block {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  max-width: 1600px;
  margin: auto;
  width: 100%;
  justify-content: center;
  border-radius: 8px;

  @include pad {
    width: 100%;

  }



  .area-block-inner {
    width: 90%;
    border: 1px solid #ddd;
    border-radius: 8px;
    background-color: #FFDDBE;
    position: relative;
    z-index: 3;

    @include miniphone {
      width: 45%;
    }

    @include phone {
      width: 320px;
    }

    h2 {

      color: #333;
      font-size: 1.5rem;
      font-weight: 600;
      letter-spacing: 1px;


      @include phone {
        font-size: 2.3rem;
        font-weight: 500;
      }
    }

    .ticket-info {
      display: flex;
      justify-content: center;
      margin: auto;
      width: 100%;
      height: 100%;

      h3.www {
        font-size: 16px;
        margin-bottom: 8px;
        color: #444;
      }

      img {

        display: none;
        width: 50px;
        object-fit: cover;
        border-radius: 0 0 0 8px;


        @include phone {

          display: grid;
          width: 115px;
          object-fit: cover;
        }




        &.party {
          display: flex;
          width: 30px;
          padding-right: 3px;


          @include phone {
            width: 40px;
            padding-right: .5rem;
          }
        }
      }

      p {

        color: #555;
      }
    }
  }
}

.www {
  font-weight: 500;
}

.ticket-threshold {

  background: #DA8600;
  color: white;
  position: relative;
  display: flex;
  justify-content: center;
  margin: auto;
  margin-right: 0px;
  z-index: 999;
  width: fit-content;
  padding: .3rem;
  font-size: .7rem;

  @include phone {
    width: fit-content;
    font-size: .8rem;
  }

}

.ticket-area {
  background: #DA8600;
  padding: 5px;
  color: white;
  margin-bottom: 5px;
  font-weight: 500;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  font-size: 1rem;

  .ticket-number {
    background: white;
    color: black;
    margin-right: 0;
    width: 90%;
    text-align: right;
    padding: .3rem;
    font-style: italic;
    font-weight: bold;
    max-width: 120px;
    font-size: 1.2rem;


    @include phone {
      font-size: 1.4rem;
      width: 230px;
      max-width: 250px;
    }
  }

}

.ticket-layout {

  margin: auto;
  margin-bottom: 5px;



  @include phone {
    width: 195px;
    margin-bottom: 0px;
  }

}

.area2 {
  color: rgb(133, 3, 3);
  font-size: 1.2rem;
  margin-top: .5rem;
}





.ticket-number.winner-mark::before {
  content: '';
  display: inline-block;
  background-image: url('https://www.ftvnews.com.tw/topics/taiwanrecall/img/pass.png');
  background-size: contain;
  background-repeat: no-repeat;
  width: 18px;
  /* 控制寬度 */
  height: 20px;
  /* 控制高度 */
  margin-right: 4px;
  margin-bottom: 3px;
  /* 與數字間距 */
  vertical-align: middle;

}



.winner-mark {
  color: rgb(214, 1, 1) !important;
}



.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}



/* Optional: 淡入淡出 */
.ticket-info {
  transition: opacity 0.5s ease;
}

.ticket-info[style*="display: none"] {
  opacity: 0;
}

.status {

  font-size: 1.35rem;
  letter-spacing: 4px;
  padding: .5rem;
  margin: .5rem;
  font-weight: 700;
  height: fit-content;
  position: absolute;
  color: rgb(255, 4, 4) !important;
  filter: drop-shadow(1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 1.2px 0 rgb(3, 3, 3)) drop-shadow(-1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 -1.2px 0 rgb(0, 0, 0));
  text-shadow: #1b010125 2.5px 3px 2px;
  z-index: 99;
  width: 70px;
  top: -.5rem;
  left: -.4rem;


  @include phone {
    position: absolute;
    font-size: 1.9rem;
    bottom: 0rem;
    line-height: 2rem;
    width: 90px;
    top: unset;
    left: .3rem;
    color: rgb(255, 4, 4) !important;
    transform: rotate(5deg);
    filter: drop-shadow(1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 1.2px 0 rgb(3, 3, 3)) drop-shadow(-1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 -1.2px 0 rgb(0, 0, 0));
    text-shadow: #1b010125 2.5px 3px 2px;

  }





}



// .status-pass {
//   color: red !important;
// }

.status-fail {
  display: none;
}

/* 同意票達門檻 → 顯眼綠色 */
.number-pass {

  background-color: #FFE2B6 !important;
}

/* 不同意票達門檻 → 顯眼橘色 */
.number-fail {
  background-color: white !important;

}



.status-pass {
  color: red !important;

}

.status-fail {
  background-color: #D9D9D9;
  /* 淺灰 */
  color: #666;
  border-radius: 8px;
  color: red !important;
}

.timer {
  display: flex;
  justify-content: end;
  max-width: 1600px;
  margin-bottom: 1rem;
}

.agree {
  font-size: .7rem;

  @include phone {
    font-size: .8rem;


  }

  span {
    width: 20px;
    padding-left: 5px;
    padding-right: 5px;

    @include phone {
      width: unset;
      font-size: .8rem;
    }
  }
}


.small {

  font-size: .7rem;



  @include phone {
    font-size: .8rem;
    padding-left: 10px;

  }

  span {
    width: 20px;
    padding-left: 5px;
    padding-right: 5px;

    @include phone {
      width: unset;
      padding: 0;
      font-size: .8rem;
    }
  }
}


.h2_layout {
  display: grid;
  grid-template-columns: 1fr 8fr;
  text-align: justify;
  gap: .5rem;
  line-height: 120%;
  padding: .5rem 0;



  .big {
    font-size: 1.7rem !important;
    line-height: 110%;
    font-weight: 800;

    @include miniphone {
      font-size: 1.2rem !important;
      line-height: 110%;
    }

    @include phone {
      font-size: 1.7rem !important;
      line-height: 110%;
    }
  }
}

.ticket-layout2 {
  width: 90%;
  margin: .5rem auto;

  h2 {
    font-size: 14px !important;

    @include miniphone {
      font-size: 12px !important;
      line-height: 120%;
    }

    @include phone {
      font-size: 16px !important;
    }
  }
}

.ticket-number2 {
  width: 210px !important;
}
</style>