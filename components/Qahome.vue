<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination } from 'swiper/modules';

const modules = [Navigation, Pagination];

const Question = [
  {
    title: "【大罷免時代｜送件罷團進度、二階開始日期？懶人包一次看】",
    subtitle: ["2025大罷免潮來襲，各公民團體紛紛自2/3日起，將罷免案送件至中選會。",
      "罷免團體送件進度、二階連署進度，以及連署人如何維護法律權利及安全？民視新聞帶您了解："],
    content: [
      "➤【大罷免時代｜57件罷免案送進中選會】",
      "2025大罷免潮來襲,各公民團體紛紛自2/3 起,將罷免案送件至中選會。截至2/18,中選會總計收到57件罷免案,包含53名立委、1 名市長與3名縣議員。",
      "➤【二階何時開始？有幾天可以連署？】",
      "中選會審查所需時間為25日，以最早送件日期2/3為例，2/28左右即有審查結果出爐，而領銜人自收到通知之次日起十日內領取連署人名冊格式，即罷免團體最快可於三月初開始二階段連署，而依選罷法第80條規定，立委的連署天數為60日（縣議員為40天），即罷免團體最晚須於五月初或五月中之前（縣議員為四月中）送出二階連署書。",
      "➤另整理罷免團隊遭跟蹤等新聞，以及罷免行動中若遇不法侵害，如何維護自身法律權利及人身安全的ＳＯＰ，歡迎透過圖片一起瞭解！"],
    imgs: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
  },
  {
    title: "【大罷免時代｜當初立委當選得票差距、被罷免門檻懶人包】",
    subtitle: [
      "第二階段與第三階段連署門檻各位知道是如何區分嗎？"],
    content: [
      "截至2/27，罷免 #國民黨立委 第一階段送交中選會 #連署書份數已達34份，罷 #民進黨立委、議員第一階段送交中選會聯署書已達24份。",
      "除此之外民視新聞還整理了，本次遭罷免立委名單與各項紀錄、當初立委當選得票差距，也列舉了公式讓各位清楚罷免難度排名說明，快點進圖片，一起來瞭解！"],
    imgs: ["21", "22", "23", "24", "25", "26", "27", "28", "29"]
  },
  {
    title: "【大罷免時代｜進入二階連署的罷團，連署時間、地點一次看】",
    subtitle: [
      "大罷免潮持續升溫，中選會公布32名藍委第一階已通過，各縣市罷免團體陸續展開二階段罷免連署行動"],
    content: [
      "➤截至2月19日，中選會已收件之罷免案為64件，其中54件為立委（含補件及退件），1件為市縣長罷免案，9件為市縣議員罷免案。",
      "中選會於2月27日公告，其中針對2月3日遞交、19位國民黨立委與遭停職的新竹市長高虹安罷免案，都通過第一階段，不過後續送的另外9名立委罷免案皆需補件；中選會後於3月3日公告，其中針對2月10日前遞交，針對13位國民黨立委罷免案都通過第一階段。",
      "➤中選會審查所需時間為25日，以最早送件日期2/3為例，2/27審查結果出爐，而領銜人自收到通知之次日起十日內領取連署人名冊格式，即罷免團體最快可於三月初開始二階段連署，而依選罷法第80條規定，立委的連署天數為60日（縣市議員為40天），即罷免團體最晚須於五月上旬(五月初或近五月中)前（縣市議員約為四月中）送出二階連署書。",
      "➤另有更多罷團資訊，歡迎透過圖片一起瞭解！"],
    imgs: ["31", "32", "33", "34", "35", "36", "37", "38", "39", "310"]
  },
];


</script>

<template>

  <div class="QA">
    <div class="layout" id="news">
      <div class="titleout">
        <h1 class="title">罷免懶人包</h1>
      </div>

      <div class="sss s" v-for="QA in Question" :key="QA.id" :value="QA.name">
        <div class="QAswiper">
          <h2> {{ QA.title }}</h2>

          <Swiper class="ssss" :modules="modules" :slides-per-view="1" :navigation="true">
            <SwiperSlide v-for="img in QA.imgs" :key="img.index"> <img class="QAimg"
                :src="'https://www.ftvnews.com.tw/topics/dabaman/img/QA/' + img + '.jpg'"></SwiperSlide>
          </Swiper>

        </div>
        <div class="QAcontent">

          <div v-for="subtitles in QA.subtitle" :key="subtitles.index">
            <h2> {{ subtitles }}</h2>
          </div>

          <br>
          <div v-for="contents in QA.content" :key="contents.index">
            <h3> {{ contents }}</h3>
            <br>
          </div>

        </div>
      </div>
      <br>
    </div>
  </div>
</template>






<style lang="scss" scoped>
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
  width: 300px;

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
</style>
