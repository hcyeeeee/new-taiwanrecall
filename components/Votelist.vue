<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import CountUp from 'vue-countup-v3';
const route = useRoute()
const baurl = route.params.baurl
const apiData = ref({})

const bamanurl = [
  { name: "林沛祥", url: "LINPEIHSIANG" },
  { name: "王鴻薇", url: "wanghungwei" },
  { name: "李彥秀", url: "LEEYENHSIU" },
  { name: "羅智強", url: "LOCHIHCHIANG" },
  { name: "徐巧芯", url: "HSUCHIAOHSIN" },
  { name: "賴士葆", url: "LaiShyhBao" },
  { name: "洪孟楷", url: "HungMongKai" },
  { name: "葉元之", url: "YEHYUANCHIH" },
  { name: "張智倫", url: "ChangChihLun" },
  { name: "林德福", url: "LINTEFU" },
  { name: "羅明才", url: "Lomingtsai" },
  { name: "廖先翔", url: "LIAOHsienHsiang" },
  { name: "牛煦庭", url: "NIUHsuTing" },
  { name: "涂權吉", url: "TuChuanChi" },
  { name: "魯明哲", url: "LuMingChe" },
  { name: "萬美玲", url: "WanMeiLing" },
  { name: "呂玉玲", url: "LUYULING" },
  { name: "邱若華", url: "ChiuJoHua" },
  { name: "高虹安", url: "KaoHungAn" },
  { name: "鄭正鈐", url: "ChengChengChien" },
  { name: "林思銘", url: "LINSZUMING" },
  { name: "顏寬恒", url: "YenKuanHeng" },
  { name: "楊瓊瓔", url: "YANGCHIUNGYING" },
  { name: "廖偉翔", url: "LIAOWEIHSIANG" },
  { name: "黃健豪", url: "HUANGCHIENHAO" },
  { name: "羅廷瑋", url: "TingWeiLo" },
  { name: "江啟臣", url: "CHIANGCHICHEN" },
  { name: "丁學忠", url: "TINGHsuehChung" },
  { name: "馬文君", url: "MaWenChun" },
  { name: "游顥", url: "YUHAO" },
  { name: "傅崐萁", url: "FUKUNCHI" },
  { name: "黃建賓", url: "HuangChienPin" },
]

const fetchData = async () => {
  try {
    const timestamp = Math.floor(Date.now() / 60000)
    const res = await fetch(`https://www.ftvnews.com.tw/topics/taiwanrecall/electionall.json`)
    //const res = await fetch(`https://melect-api.ftvnews.com.tw/tickets/ftvelect.json?t=${timestamp}`)
    const json = await res.json()
    apiData.value = json
  } catch (err) {
    console.error('資料抓取失敗', err)
  }
}
// ✅ 整合票數資料 + voteurl
const mergedData = computed(() => {
  if (!apiData.value?.T1?.detail) return []

  return apiData.value.T1.detail.flatMap(area =>
    area.tickets.map(ticket => {
      const name = ticket.candName.trim()
      const matched = bamanurl.find(i => i.name === name)
      return {
        name,
        voteurl: matched?.url || '',
        city: area.areaName,
        agreeTks: ticket.agreeTks,
        disagreeTks: ticket.disagreeTks,
        thresholdTks: ticket.thresholdTks,
        adptVictor: ticket.adptVictor,
      }
    })
  )
})

// ✅ 根據網址過濾出要顯示的候選人資料
const filteredData = computed(() =>
  mergedData.value.filter(item => item.voteurl === baurl)
)

// ✅ 票數格式化
const formatToWan = (num) => {
  if (!num) return '無資料'
  const n = Number(num)
  if (isNaN(n)) return num
  if (n < 10000) return n.toString()

  const wan = Math.floor(n / 10000)
  const rest = n % 10000
  return `${wan}萬${rest.toString().padStart(4, '0')}`
}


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
onMounted(() => {
  fetchData()
  setInterval(fetchData, 60000);
})

</script>

<template>
  <div>
    <div v-for="item in filteredData" :key="item.name" class="all-candidate-vote">
      <div>

        <div class="vote-info candidate-bg" :class="statusClass(item.adptVictor)">
          <div class="right">

            <div class="right-top">
              <img class="candpic"
                :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/vote/vote' + item.name + '.png?v=2'"
                :alt="item.name" />
              <p class="status1 candpic">
                {{
                  item.adptVictor === 'Y'
                    ? '罷免成功'
                    : item.adptVictor === 'N'
                      ? '罷免失敗'
                      : ''
                }}
              </p>
            </div>
          </div>

          <div class="left">

            <div class="ticket-layout">
              <div class="wwwww">
                <div class="candpic2-status">
                  <img class="candpic2"
                    :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/vote/vote' + item.name + '.png?v=2'"
                    :alt="item.name" />

                  <p class="status2 ">
                    {{
                      item.adptVictor === 'Y'
                        ? '罷免成功'
                        : item.adptVictor === 'N'
                          ? '罷免失敗'
                          : ''
                    }}
                  </p>
                </div>

                <div class="name">
                  <div class="name-party">
                    <img v-if="item.name == '高虹安'" class="party"
                      src="https://www.ftvnews.com.tw/topics/taiwanrecall/img/民眾黨.png" alt="">
                    <img v-else class="party" src="https://www.ftvnews.com.tw/topics/taiwanrecall/img/國民黨.png" alt="">
                    <h1>{{ item.name }}</h1>
                  </div>
                  <div class="ticket-threshold"> {{ item.city }} | 罷免門檻{{ formatToWan(item.thresholdTks) }}票</div>
                </div>

              </div>
              <div class="ticket-area">
                <span>同意</span>
                <count-up class="ticket-number" :class="[
                  agreeClass(item.agreeTks, item.thresholdTks),
                  item.adptVictor === 'Y' ? 'winner-mark' : ''
                ]" :end-val="item.agreeTks" :duration="1.5" :formatting-fn="formatToWan" :key="item.agreeTks" />
              </div>
              <div class="ticket-area">
                <span>不同意</span>
                <count-up class="ticket-number " :class="[
                  disagreeClass(item.disagreeTks, item.thresholdTks),
                  item.adptVictor === 'N' ? 'winner-mark' : ''
                ]" :end-val="item.disagreeTks" :duration="1.5" :formatting-fn="formatToWan" :key="item.disagreeTks" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
@mixin miniphone {
  @media (min-width: 310px) {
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



.zone {
  border-top: 1px solid black;
  display: flex;
  justify-content: end;
  align-items: center;
  font-size: .8rem;
  padding: 0 .5rem;

  @include phone {
    font-size: .8rem;
    padding: .4rem;
  }
}

.candidate-bg {
  background: #FFDDBE;
  width: 95%;
  gap: .5rem;
  margin: auto;
  background: #FFDDBE;
  border-radius: 15px;
  box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;
  display: flex;
  justify-content: center;

}

.all-candidate-vote {
  position: relative;
  margin: 1rem auto;
  max-width: 1500px;
}

.right {

  .right-top {
    position: relative;

    .date {
      position: absolute;
      bottom: 0rem;
      right: 0rem;
      padding: .5rem;
      color: #8E5800;
      background: orange;
    }
  }

  .right-bottom {
    border: 3px solid orange;
    border-radius: 0rem 0rem 1rem 1rem;
    background: #F2F2F2;
  }
}


.left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  width: 100%;

  @include phone {
    width: unset;
  }



  .name {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: end;
    padding: 0 .5rem;
    gap: .5rem;
    margin: 1rem 0;
    flex-direction: column;

    @include pad {
      margin: 1rem auto;
      align-items: center;
      justify-content: center;
      flex-direction: row;

    }

    .name-party {
      display: flex;
    }

    h1 {
      font-size: 1.6rem;
      font-weight: 500;
      letter-spacing: .1rem;

      @include pad {
        font-size: 2rem;

      }
    }

    img {
      display: grid;
      width: 80px;

      @include pad {

        object-fit: cover;

      }

      &.party {
        width: 28px;
        z-index: 2;
        object-fit: cover;
        padding-right: .2rem;

        @include pad {
          width: 35px;
          height: 35px;

        }
      }
    }
  }



  .ticket-threshold {
    background: #DA8600;
    color: white;
    font-size: .9rem;
    width: fit-content;
    display: flex;
    justify-content: end;
    margin-right: 0px;
    z-index: 999;
    padding: .3rem;

    @include pad {

      font-size: 1rem;
      padding: .5rem 1rem;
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
    text-align: center;
    justify-content: end;
    gap: .5rem;

    @include pad {
      font-size: 1.3rem;
    }

    span {
      margin: auto;
    }


    .ticket-number {
      background: white;
      color: black;
      margin-right: 0;
      width: 70%;
      text-align: right;
      padding: .3rem;
      font-style: italic;
      font-size: 1.3rem;
      font-weight: blod;

      @include phone {
        width: 60%;
      }


      @include pad {
        width: 70%;
        font-size: 1.8rem;
      }
    }

  }

  .ticket-layout {
    width: 90%;

    @include miniphone {
      width: 90%;
    }

    @include phone {
      width: 250px;
    }

    @include pad {
      width: 450px;
    }


    @include web {
      width: 550px;
    }


  }
}

.pass {

  width: 50px;
  display: flex;
  justify-content: center;
  margin-left: 1rem;
  margin: auto;
  position: absolute;

  padding: .5rem 1rem;
  border-radius: .5rem .5rem 0px 0px;
  color: #DF3A36;
  font-weight: 600;
  font-size: 1.2rem;
  right: 0;
  bottom: 0;
  border-radius: 15px;

  @include pad {
    background: #FFDDBE;
    width: 10%;
    right: 5%;
    top: 5%;
  }

}


.candpic {
  display: none;

  @include phone {
    display: flex;
    width: 150px;
  }
}





.status1 {
  position: absolute;
  color: rgb(255, 4, 4) !important;
  transform: rotate(5deg);
  filter: drop-shadow(1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 1.2px 0 rgb(3, 3, 3)) drop-shadow(-1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 -1.2px 0 rgb(0, 0, 0));
  text-shadow: #1b010125 2.5px 3px 2px;
  letter-spacing: .2rem;
  font-size: 1.2rem;
  left: 0rem;
  top: 4.5rem;
  line-height: 120%;
  width: 100px;
  bottom: 2rem;
  top: unset;
  width: unset;
  left: .7rem;
  font-size: 1.8rem;

}


.candpic2-status {
  position: relative;
}


.candpic2 {
  display: flex;
  width: 80px;
  object-fit: cover;
  margin: auto;
  justify-content: center;


  @include phone {
    display: none;
    position: absolute;
  }


}

.status2 {
  display: flex;
  position: absolute;
  color: rgb(255, 4, 4) !important;
  transform: rotate(5deg);
  filter: drop-shadow(1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 1.2px 0 rgb(3, 3, 3)) drop-shadow(-1.2px 0 0 rgb(0, 0, 0)) drop-shadow(0 -1.2px 0 rgb(0, 0, 0));
  text-shadow: #1b010125 2.5px 3px 2px;
  letter-spacing: .2rem;
  font-size: 1.2rem;
  left: 0rem;
  top: 4.5rem;
  line-height: 120%;
  width: 100px;


  @include phone {
    display: none;
  }
}


/* 同意票達門檻 → 顯眼綠色 */
.number-pass {

  background-color: #FFE2B6 !important;
}

/* 不同意票達門檻 → 顯眼橘色 */
.number-fail {
  background-color: white !important;

}



.status-fail {
  background-color: #D9D9D9;
  border-radius: 8px;
}

.wwwww {
  display: flex;
  flex-direction: row;
  justify-content: space-around;

  @include phone {

    flex-direction: row;
    justify-content: space-between;
  }
}

.ticket-number.winner-mark::before {
  content: '';
  display: inline-block;
  background-image: url('https://www.ftvnews.com.tw/topics/taiwanrecall/img/pass.png');
  background-size: contain;
  background-repeat: no-repeat;
  width: 16px;
  /* 控制寬度 */
  height: 16px;
  /* 控制高度 */
  margin-right: 4px;
  margin-bottom: 5px;
  /* 與數字間距 */
  vertical-align: middle;

  @include pad {
    width: 25px;
    /* 控制寬度 */
    height: 25px;
  }
}

.ticket-number::after {
  content: '票';
}

.winner-mark {
  color: rgb(214, 1, 1) !important;
}
</style>