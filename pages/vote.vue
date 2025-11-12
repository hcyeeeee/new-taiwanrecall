<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import CountUp from 'vue-countup-v3';

const data = ref(null);
const visibleTickets = ref([]); // 顯示中的 key
const currentIndex = ref(0);
const remainingTime = ref(15); // 每組顯示秒數

let updateTimer = null;
let countdownTimer = null;
let dataRefreshTimer = null;

const getTimestamp = () => Math.floor(Date.now() / (1000 * 60));

const fetchData = async () => {
  const timestamp = getTimestamp();
  //const url = `https://www.ftvnews.com.tw/topics/taiwanrecall/test2.json?t=${timestamp}`;
  const url = `https://melect-api.ftvnews.com.tw/tickets/ftvelect.json?t=${timestamp}`;
  try {
    const res = await fetch(url);
    const json = await res.json();
    if (!json.error) {
      json.T1.detail.forEach(area => {
        area.tickets = area.tickets.filter(t => t && t.candName);
      });
      data.value = json;
      updateVisible();
    }
  } catch (err) {
    console.error('前端錯誤：資料抓不到', err);
  }
};

const updateVisible = () => {
  if (!data.value) return;

  // T1 候選人
  const allT1 = data.value.T1.detail.flatMap(area =>
    area.tickets.map(ticket => `${area.areaNo}-${ticket.candName}`)
  );

  // T2 公投
  const allT2 = [
    `T2-同意-${data.value.T2.agreeTks}`,
  ];

  // 合併一起輪播
  const all = [...allT1, ...allT2];

  const start = currentIndex.value;
  const end = start + 4;
  visibleTickets.value = all.slice(start, end);
  currentIndex.value = end >= all.length ? 0 : end;
  remainingTime.value = 15;
};

onMounted(() => {
  fetchData();
  updateTimer = setInterval(updateVisible, 15000);
  countdownTimer = setInterval(() => {
    if (remainingTime.value > 0) remainingTime.value--;
  }, 1000);
  dataRefreshTimer = setInterval(fetchData, 60000);
});

onBeforeUnmount(() => {
  clearInterval(updateTimer);
  clearInterval(countdownTimer);
  clearInterval(dataRefreshTimer);
});

// 判斷 T1 是否顯示
const shouldShow = (areaNo, candName) => {
  return visibleTickets.value.includes(`${areaNo}-${candName}`);
};

// 判斷 T2 是否顯示
const shouldShowT2 = (label, value) => {
  return visibleTickets.value.includes(`T2-${label}-${value}`);
};

// class 工具
const statusClass = (val) => {
  if (val === 'Y') return 'status-pass';
  if (val === 'N') return 'status-fail';
  return 'status-empty';
};
const agreeClass = (agree, threshold) => {
  return agree >= threshold ? 'number-pass' : '';
};
const disagreeClass = (disagree, threshold) => {
  return disagree >= threshold ? 'number-fail' : '';
};

// 數字轉換 (萬)
const formatToWan = (num) => {
  return num.toString().replace(/\B(?=(\d{4})+(?!\d))/g, '萬');
};
</script>

<template>

  <div class="out" v-if="data && data.T1">
    <div class="area-block">
      <!-- T1 區塊 -->
      <template v-for="area in data.T1.detail" :key="area.areaNo">
        <template v-for="ticket in area.tickets" :key="ticket.candNo">
          <div v-if="ticket && shouldShow(area.areaNo, ticket.candName)" class="area-block-inner">
            <div class="ticket-info" :class="statusClass(ticket.adptVictor)">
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
                  <img class="party" src="https://www.ftvnews.com.tw/topics/taiwanrecall/img/國民黨.png" alt="">
                  <h2 class="www">{{ ticket.candName }}</h2>
                </div>
                <br />
                <div class="ticket-layout">
                  <div class="ticket-threshold">
                    {{ area.areaName }}｜
                    罷免門檻 {{ ticket.thresholdTks.toString().replace(/\B(?=(\d{4})+(?!\d))/g, '萬') }}
                  </div>
                  <div class="ticket-area agree">
                    同意
                    <count-up class="ticket-number" :class="[
                      agreeClass(ticket.agreeTks, ticket.thresholdTks),
                      ticket.adptVictor === 'Y' ? 'winner-mark' : ''
                    ]" :end-val="ticket.agreeTks" :duration="1.5" :formatting-fn="formatToWan"
                      :key="ticket.agreeTks" />
                  </div>
                  <div class="ticket-area small">
                    不同意
                    <count-up class="ticket-number" :class="[
                      disagreeClass(ticket.disagreeTks, ticket.thresholdTks),
                      ticket.adptVictor === 'N' ? 'winner-mark' : ''
                    ]" :end-val="ticket.disagreeTks" :duration="1.5" :formatting-fn="formatToWan"
                      :key="ticket.disagreeTks" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </template>

      <!-- 🆕 T2 區塊 -->
      <div v-if="shouldShowT2('同意', data.T2.agreeTks)" class="area-block-inner">
        <div>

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
                <count-up class="ticket-number ticket-number2" :class="{ 'number-pass': data.T2.agreeTks > 5000523 }"
                  :end-val="data.T2.agreeTks" :duration="1.5" :formatting-fn="formatToWan" :key="data.T2.agreeTks" />
              </div>
              <div class="ticket-area small">
                不同意
                <count-up class="ticket-number ticket-number2" :end-val="data.T2.disagreeTks" :duration="1.5"
                  :formatting-fn="formatToWan" :key="data.T2.disagreeTks" />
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
  @media (min-width: 1420px) {
    @content;
  }
}


.out {
  padding-top: .5rem;
  background: white;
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
  margin-left: -1rem;
  margin-top: .5rem;
  margin-right: .5rem;
  width: 200px;
}

.area-block {
  display: flex;
  overflow: hidden;
  gap: 10px;
  max-width: 1400px;
  margin: auto;
  width: 100%;
  justify-content: start;

  @include pad {
    width: 100%;

  }


  .area-block-inner {
    width: 250px;
    border: 1px solid #ddd;
    border-radius: 8px;
    background-color: #ffebd7;
    position: relative;
    z-index: 3;

    @include pad {
      width: 320px;
    }

    h2 {
      font-size: 2.4rem;
      color: #333;
    }

    .ticket-info {
      display: flex;
      justify-content: center;
      margin: auto;
      padding: .5rem 0 0;


      h3.www {
        font-size: 16px;
        margin-bottom: 8px;
        color: #444;
      }

      img {
        display: none;

        @include pad {
          display: grid;
          width: 130px;
          object-fit: cover;
          border-radius: 8px 0 0 8px;
        }

        &.party {
          display: flex;
          width: 40px;
          padding-right: .5rem;
        }
      }

      p {
        font-size: 14px;
        color: #555;
      }
    }
  }
}

.www {
  font-weight: 500;
}

.ticket-threshold {
  background: #da8600d6;
  color: white;
  position: relative;
  font-size: .9rem;
  width: fit-content;
  display: flex;
  justify-content: center;
  margin: auto;
  margin-right: 0px;
  padding: 3px;
  z-index: 999;
}

.ticket-area {
  background: #da8600d6;
  padding: 5px;
  color: white;
  margin-bottom: 5px;
  font-weight: 500;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  font-size: 1.2rem;

  .ticket-number {
    background: white;
    color: black;
    margin-right: 0;
    width: 130px;
    text-align: right;
    padding: .3rem;
    font-style: italic;
    font-size: 1.8rem;
    font-weight: bold;
  }

}

.ticket-layout {
  width: 205px;
  margin-bottom: 5px;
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
  width: 20px;
  /* 控制寬度 */
  height: 22px;
  /* 控制高度 */
  margin-right: 4px;
  margin-bottom: 2px;
  /* 與數字間距 */
  vertical-align: middle;
}




.status {
  font-size: 1.5rem !important;
  font-weight: 500;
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
  font-size: 2rem !important;
  width: 80px;
  letter-spacing: 5px;
  line-height: 2rem;
  padding: .5rem;
  margin: .5rem;
  font-weight: 700;
  height: fit-content;
  position: absolute;
  bottom: 0rem;
  left: .5rem;
  color: rgb(255, 5, 5) !important;
  transform: rotate(5deg);
  filter: drop-shadow(1px 0 0 rgba(0, 0, 0, 0.754)) drop-shadow(0 1px 0 rgba(3, 3, 3, 0.713)) drop-shadow(-1px 0 0 rgb(0, 0, 0)) drop-shadow(0 -1px 0 rgb(0, 0, 0));
  text-shadow: #1b010125 2.5px 3px 2px;
}


.status-fail {
  display: none;
}

/* 同意票達門檻 → 顯眼綠色 */
.number-pass {
  background-color: #fde9c5 !important;
}

/* 不同意票達門檻 → 顯眼橘色 */
.number-fail {
  background-color: white !important;

}

.small {
  font-size: .95rem;
}

.agree {
  padding-left: .5rem;
}


.status-pass {
  color: rgb(255, 5, 5) !important;

}

.status-fail {
  background-color: #D9D9D9;
  /* 淺灰 */
  color: #666;
  border-radius: 8px;
  color: red !important;
}

.winner-mark {
  color: rgb(214, 1, 1) !important;
}

.ticket-layout2 {
  width: 90%;
  margin: .5rem auto;

  h2 {
    font-size: 16px !important;
  }
}

.ticket-number2 {
  width: 210px !important;
}

.h2_layout {
  display: grid;
  grid-template-columns: 1fr 8fr;
  text-align: justify;
  gap: .5rem;
  line-height: 120%;

  .big {
    font-size: 1.7rem !important;
    line-height: 110%;
    font-weight: 800;
  }
}
</style>