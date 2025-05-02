<template>
  <div class="layout">
    <div class="layout_grid">
      <p>{{ title }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      title: `文字內容｜徐幸琪、徐薇淳、黃珮芸、蔡漢青\n Copyright © 2025 民視新聞網路部 社群中心`,
    }
  },
}
</script>

<style scoped>
.layout {
  color: black;
  background-color: #F2F2F2;
  white-space: pre-wrap;
}

.layout_grid {
  grid-template-columns: 1fr;
  padding: 2rem 0;

}

p {
  text-align: center;
  font-size: 1rem;
  line-height: 150%;
  font-weight: 500;
}



@media screen and (min-width: 768px) {

  p {
    text-align: center;
    font-size: 1rem;
    font-weight: 500;
    line-height: 200%;
  }
}
</style>
