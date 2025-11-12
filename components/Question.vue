<script setup>
import { ref, onMounted } from 'vue'

// QA 資料
const Question = [
   {
      title: "【全台大罷免闖關三階！各團罷免進度到哪？】",
      subtitle: ["2025年全台大罷免邁向第三階段，中選會已於6月20日公布成案名單與投票日期，一起來了解罷免最新進度"],
      content: [
         "➤三階有哪些注意事項？",
         "➤哪些立委被罷免的可能性最高？專家如何評估？",
         "➤此次大罷免，為何藍營多人被檢調搜查？被約談合法嗎？",
         "➤各地選委會篩選標準為何？南投選委會的作法為何引發爭議？",
         "➤遇到不法怎麼應對？",
         "➤立委沒罷成功，就不能再提出罷免？所謂無敵星星到底是什麼？",

         "●了解更多：",
         '<a class="a" href="https://www.ftvnews.com.tw/news/detail/2025619W0773" target="_blank">1.【不斷更新】全台大罷免二階連署送件進度、罷免成案名單、三階投票法定門檻一次看</a>',
         '<a class="a" href="https://www.ftvnews.com.tw/news/detail/2025620W0485" target="_blank">2.全台大罷免出現哪些爭議？偽造連署、選委會查筆跡？打壓志工？</a>',],
      imgs: ["QA2", "QA3", "QA4", "QA5", "QA6", "QA7", "QA8", "QA9", "QA1",]
   },
   {
      title: "【大罷免時代｜全台大罷免懶人包】",
      subtitle: ["第二階段罷免連署有哪些注意事項？民眾如何維護法律權利及安全？民視新聞帶您了解："],
      content: [
         "➤【二階連署進入倒數！你該知道的5件事】",
         "1.簽過一階的朋友，二階都可以再簽",
         "2.軍公教可參與二階連署",
         "3.本次連署依舊法，二階不用身分證影本",
         "4.網謠傳不得以簡體字、異體字、阿拉伯數字填寫，中選會已強調此為不實訊息，如填寫「台」或「臺」皆可",
         "5.符合中選會規範格式的連署書，地址欄可採親簽或電腦打字 ，但簽名欄務必親簽或蓋章",

         "⚠️現階段，如果馬祖剷雪大隊、珍重再見要遞交連署書，因新法已公告實施，所以需同時附上身分證影本",
         "➤【收到地方政府寄來的「罷免查詢單」怎麼應對？】",
         "「查詢單」是由選委會挑選提議人名冊寄出，一旦收到請當天立即填寫、拍照存證、回郵限時掛號給選委會。",
         "➤【如何維護自身法律權利及人身安全？ＳＯＰ一次看】",
         "公民們如遭遇不法，請記得錄影存證、尋求他人協助，或前往議員／立委服務處陳情，以維護自身法律權利及人身安全。",
         "➤歡迎搭配圖片參考👀",],
      imgs: ["1", "2", "3", "4", "5", "6"]
   },
   {
      title: "【大罷免時代｜全台大罷免懶人包】",
      subtitle: [
         "第二階段何時送件?相關審查時間要多久?各政黨與公民們籌劃了哪些行動？民視新聞帶您了解："],
      content: [
         "➤【第二、三階段罷免門檻及時間軸】",
         "中選會審查所需時間為25日，以最早送件日期2/3為例，2/27即有審查結果出爐，而領銜人自收到通知之次日起十日內領取連署人名冊格式，即罷免團體最快可於三月初開始二階段連署，而依選罷法第80條規定，立委的連署天數為60日（縣議員為40天），即罷免團體最晚須於五月初或五月中之前（縣議員為四月中）送出二階連署書。",
         "➤【2025被罷免成功可能性排名】",
         "排序公式為：（法定罷免門檻／當年對手最高得票數）% 目的在簡單比較「需要多少％的對手票轉化為罷免票，才能達到罷免門檻」。如數字為80%，則為「只要80%的對手票轉化為罷免票，罷免即達門檻」之意。因此數字越小，罷免難度越低；數字越大，罷免難度越高。⚠️此排名僅供參考。",
         "➤【各政黨宣講與公民行動一覽】",
         "🟢民進黨舉辦八場「人民是頭家」政策宣講活動🟦國民黨舉辦「反惡罷．護民主」還錢於民政策說明會⬜民眾黨舉辦兩場「人民要當家」全民問政宣講🕊️公民團體聲援罷免活動遍地開花", "➤歡迎搭配圖片參考👀"],
      imgs: ["8", "9", "10", "11", "12", "13", "14", "15", "16", "17"]
   },
];

// 為每組 QA 各自建立 currentIndex
const indexes = ref(Question.map(() => 0))

const next = (i) => {
   const total = Question[i].imgs.length
   indexes.value[i] = (indexes.value[i] + 1) % total
}

const prev = (i) => {
   const total = Question[i].imgs.length
   indexes.value[i] = (indexes.value[i] - 1 + total) % total
}

// 自動播放
onMounted(() => {
   setInterval(() => {
      Question.forEach((q, i) => {
         next(i)
      })
   }, 10000) // 每5秒換一張
})
</script>

<template>
   <div class="QA">
      <div class="layout" id="news">
         <div class="titleout">
            <h1 class="title">罷免懶人包</h1>
         </div>

         <div class="sss s" v-for="(QA, i) in Question" :key="QA.imgs[0]">
            <div class="QAswiper">
               <h2>{{ QA.title }}</h2>

               <div class="carousel-wrapper">
                  <div class="carousel-container">
                     <div class="carousel-slide" :style="{ transform: `translateX(-${indexes[i] * 100}%)` }">
                        <div v-for="img in QA.imgs" :key="img" class="carousel-item">
                           <img :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/QA/' + img + '.png?v=2'"
                              :alt="'圖片' + img" />
                        </div>
                     </div>
                  </div>
                  <button class="prev" @click="prev(i)">
                     < </button>

                        <button class="next" @click="next(i)">></button>
               </div>
            </div>

            <div class="QAcontent">
               <div v-for="sub in QA.subtitle" :key="sub">
                  <h2>{{ sub }}</h2>
               </div>

               <br />

               <div v-for="content in QA.content" :key="content">
                  <h3 v-html="content"></h3>
               </div>
            </div>
         </div>
      </div>
   </div>
</template>

<style scoped lang="scss">
@mixin phone {
   @media (min-width: 500px) {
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




h3 {
   line-height: 150%;
   word-wrap: break-word;
}

.s {
   position: relative;
   width: 100%;
   margin: auto;
}


.QAswiper {
   h2 {
      display: flex;
      line-height: 150%;
      font-size: 1.5rem;
      font-weight: 500;
      text-align: justify;
   }
}

.sss {
   display: grid;
   grid-template-columns: 1fr;
   gap: 2rem;
   width: 95%;

   margin: auto;
   margin-bottom: 3rem;

   @include pad {
      grid-template-columns: 1fr 1fr;
   }

}

img {
   width: 100%;

}


.ssss {
   width: 350px;

   @include phone {
      width: 550px;

   }

   @include pad {
      width: 700px;

   }
}

.QAcontent {
   padding: 2rem;
   background: white;
   font-size: 1.2rem;
   border-radius: 15px;
   border: 5px solid orange;
   display: flex;
   flex-direction: column;
   align-items: start;
   justify-content: center;
}



.layout {

   margin: 1rem auto;
   padding: 0rem;
   max-width: 1500px;
   width: 90%;


   @include pad {
      padding: 1rem;
      width: 95%;
   }
}






.titleout {
   display: flex;
   align-items: center;
   width: fit-content;
   justify-content: center;
   margin: auto;

   &::before {

      content: url("../assets/textbg.png");
      ;
   }

   &::after {

      content: url("../assets/textbg.png");
      ;
   }
}

h1 {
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

h3 {
   display: flex;
   line-height: 150%;
   font-size: 1.2rem;
}


h2 {
   display: flex;
   line-height: 150%;
   font-size: 1.5rem;
   font-weight: 500;
   text-align: justify;
}


.custom-prev,
.custom-next {
   width: 32px;
   height: 32px;
   background-size: contain;
   background-repeat: no-repeat;
   background-position: center;
}

.custom-prev {
   background-image: url('https://www.ftvnews.com.tw/topics/taiwanrecall/img/arrowleft.png');
}

.custom-next {
   background-image: url('https://www.ftvnews.com.tw/topics/taiwanrecall/img/arrowright.png');
}


.QAcontent h3 {
   margin-bottom: .5rem;
   /* 每段底下留空間 */
   line-height: 1.5;
   /* 行高好閱讀 */
   white-space: pre-line;
   /* 保留換行符號 */
}

.QAcontent h3::before {
   margin-right: 0.4em;
}

.carousel-wrapper {
   position: relative;
   width: 100%;
   max-width: 700px;
   margin: 2rem auto;
   overflow: hidden;
}

.carousel-container {
   width: 100%;
   overflow: hidden;
}

.carousel-slide {
   display: flex;
   transition: transform 0.5s ease-in-out;
}

.carousel-item {
   min-width: 100%;
   box-sizing: border-box;
}

img {
   width: 100%;
   display: block;
}

button.prev,
button.next {
   position: absolute;
   top: 50%;
   transform: translateY(-50%);
   z-index: 10;
   background: rgba(255, 255, 255, 0.8);
   border: none;
   font-size: 1.4rem;
   padding: 0.3rem;
   cursor: pointer;
   color: gray;
   box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;

   @include phone {

      font-size: 1.8rem;
      padding: 0.5rem;
   }

}

button.prev {
   left: 10px;
}

button.next {
   right: 10px;
}

.a {
   color: #5092e9 !important;
}
</style>