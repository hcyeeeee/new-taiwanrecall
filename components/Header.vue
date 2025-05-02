<template>
  <div class="layout">
    <div class="nav">
      <img class="logoimg" src="../assets/logo.png" @click="linkhome">
      <div class="navIcon">
        <div v-for="link in links" :key="link">
          <Nuxt-link class="linkicon" :to="link.url">{{ link.name }}</Nuxt-link>
        </div>
      </div>
      <div class="navIcon">
        <div v-for="iconItem in icons" :key="iconItem.name" @click="handleClick(iconItem)">
          <img :src="'https://www.ftvnews.com.tw/topics/taiwanrecall/img/' + iconItem.name + '.png'"
            alt="iconItem.name">
        </div>
      </div>

    </div>
    <div class="bottom ">
      <div>
        <NuxtLink class="linkicon" to="/">回首頁</NuxtLink>
        <p>|</p>
        <NuxtLink class="linkicon" to="/list">全台罷免清單</NuxtLink>
        <p>|</p>
        <NuxtLink class="linkicon" to="/QA">懶人包</NuxtLink>
      </div>
    </div>
  </div>
</template>
<script setup>

const icons = [
  { name: 'facebook' },
  { name: 'line' },
  { name: 'share' },
]

const links = [
  { name: '回到首頁', url: '/' },
  { name: '全台大罷免清單', url: '/list' },
  { name: '罷免懶人包', url: '/QA' },
]

const handleClick = (iconItem) => {
  if (iconItem.name === 'facebook') {
    window.open('https://www.facebook.com/sharer.php?u=https://www.ftvnews.com.tw/topics/taiwanrecall/list', '_blank');
  } else if (iconItem.name === 'line') {
    window.open('https://social-plugins.line.me/lineit/share?url=https://www.ftvnews.com.tw/topics/taiwanrecall/list', '_blank');
  } else if (iconItem.name === 'share') {
    copyUrl();
  }
}

const copyUrl = async () => {
  const url = window.location.href + '?utm_source=topicpage&utm_medium=copybutton';
  try {
    await navigator.clipboard.writeText(url); // 等待複製完成
    alert('網址複製成功!');
  } catch (err) {
    console.error('複製失敗:', err);
  }
};

const linkhome = async () => {
  window.open('https://www.ftvnews.com.tw/', '_blank')
}

</script>



<style lang="scss">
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

.nav {
  display: flex;
  justify-content: space-between;
  margin: auto;
  align-items: center;
  height: 50px;
  width: 95%;
  width: 100%;
  max-width: 1600px;

  .logoimg {
    width: 150px;

    &:hover {
      cursor: pointer;
      opacity: .9;
    }
  }

  .navIcon {
    display: flex;
    gap: 1rem;
    align-items: center;
    display: none;

    @include pad {
      display: flex;
    }

    img {

      height: 25px;
      cursor: pointer;

      @include pad {
        height: 30px;
      }


      &:hover {
        height: 26px;
        opacity: .8;

        @include pad {
          height: 31px;
        }
      }
    }
  }
}


.linkicon {
  color: black;
  display: flex;
  align-items: center;
  gap: .5rem;
  font-size: 1rem;
  font-weight: 500;

  @include pad {
    font-size: 1.2rem;
  }

  &::before {
    content: url('../assets/vote.png');
  }
}


// BottomNav
.bottom {
  position: fixed;
  bottom: 0px;
  background: rgba(210, 210, 210, 0.85);
  backdrop-filter: blur(2.5px);
  z-index: 9999;
  width: 100%;

  @include pad {
    display: none;
  }

  div {
    display: flex;
    margin: auto;

    p {
      color: white;
      margin: auto 0;
    }

    a {
      color: rgb(0, 0, 0);
      margin: 0.5rem auto;
      padding: 0.5rem 0.2rem;
      font-weight: 450;

      &:hover {
        color: #f9f5ef;
        transition: 0.1s all;
      }
    }
  }
}
</style>