<template>
  <div class="all2">
    <Header />
    <Banner />
    <NuxtPage />

    <Video />
    <News />
    <XXfooter />

  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import Hotjar from '@hotjar/browser';
const siteId = 5318489;
const hotjarVersion = 6;

useHead({
  title: "2025大罷免時代 全台連署資訊｜罷免名單、門檻看這裡",
  meta: [
    { property: "og:title", content: "2025大罷免時代 全台連署資訊｜罷免名單、門檻看這裡" },
    {
      property: "og:url",
      content: "https://www.ftvnews.com.tw/topics/taiwanrecall"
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
});

const loadInfogramScript = () => {
  if (document.getElementById('infogram-async')) {
    return;
  }
  const script = document.createElement('script');
  script.async = true;
  script.id = 'infogram-async';
  script.src = '//e.infogram.com/js/dist/embed-loader-min.js';
  document.head.appendChild(script);
};


onMounted(() => {
  loadInfogramScript();
  Hotjar.init(siteId, hotjarVersion);
});
</script>
<style lang="scss">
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

.all2 {
  background: #F2F2F2;
  font-family: "Noto Sans TC";

}

a {
  text-decoration: none;
  color: #ff993f;
}

html,
body,
div,
span,
applet,
object,
iframe,
h1,
h2,
h3,
h4,
h5,
h6,
p,
blockquote,
pre,
a,
abbr,
acronym,
address,
big,
cite,
code,
del,
dfn,
em,
img,
ins,
kbd,
q,
s,
samp,
small,
strike,
strong,
sub,
sup,
tt,
var,
b,
u,
i,
center,
dl,
dt,
dd,
ol,
ul,
li,
fieldset,
form,
label,
legend,
table,
caption,
tbody,
tfoot,
thead,
tr,
th,
td,
article,
aside,
canvas,
details,
embed,
figure,
figcaption,
footer,
header,
hgroup,
menu,
nav,
output,
ruby,
section,
summary,
time,
mark,
audio,
video {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 100%;
  font: inherit;
  vertical-align: baseline;
}

/* HTML5 display-role reset for older browsers */
article,
aside,
details,
figcaption,
figure,
footer,
header,
hgroup,
menu,
nav,
section {
  display: block;
}

body {
  line-height: 1;
}

ol,
ul {
  list-style: none;
}

blockquote,
q {
  quotes: none;
}

blockquote:before,
blockquote:after,
q:before,
q:after {
  content: '';
  content: none;
}

table {
  border-collapse: collapse;
  border-spacing: 0;
}

select {
  appearance: none;
  -moz-appearance: none;
  -webkit-appearance: none;
  background: url("../assets/angle-down.png") no-repeat scroll right center transparent;
  padding-right: 10px;
  background: antiquewhite;
  border-radius: 10px;
  font-size: 1.2rem;
  padding: .5rem;
  border: 0px solid transparent;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px;
}

.active {
  border-bottom: 2px solid #ffa500;
}

select {
  width: 150px;
  font-weight: 500;
  appearance: none;
  -moz-appearance: none;
  -webkit-appearance: none;
  background: url("/assets/angle-down.png") no-repeat scroll right center white;
  padding-right: 10px;
  color: black;
}



.swiper-button-prev::after,
.swiper-button-next::after {
  content: '' !important;
  display: none;

  @include phone {
    display: block !important;
    width: 40px; // ← 加大這裡
    height: 40px; // ← 加大這裡
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }
}

.swiper-button-prev::after {
  @include phone {
    background-image: url('https://www.ftvnews.com.tw/topics/taiwanrecall/img/arrowleft.png');
  }
}

.swiper-button-next::after {
  @include phone {
    background-image: url('https://www.ftvnews.com.tw/topics/taiwanrecall/img/arrowright.png');
  }
}
</style>