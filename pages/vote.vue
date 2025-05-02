<script setup lang="ts">
const agreePercent = 45
const threshold = 50 // 門檻位置（百分比）
</script>

<template>

  <div class="bar-container">
    <div class="bar agree" :style="{ width: agreePercent + '%' }">
      {{ agreePercent }}%
    </div>
    <div class="bar disagree" :style="{ width: (100 - agreePercent) + '%' }">
      {{ 100 - agreePercent }}%

    </div>
    <!-- 門檻線 -->
    <div class="threshold-line" :style="{ left: threshold + '%' }">
      <div class="line"></div>
      <div class="label">門檻 {{ threshold }}%</div>
    </div>
  </div>
  <div class="label-container">
    <span>同意</span>
    <span>不同意</span>
  </div>
</template>
<style lang="scss" scoped>
.bar-container {
  position: relative;
  display: flex;
  height: 40px;
  width: 100%;
  border-radius: 5px;
  overflow: hidden;
  background-color: #eee;
  margin-bottom: 8px;
  max-width: 1000px;
  margin: 5rem auto;
}

.bar {
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 16px;

  &.agree {
    background-color: #8b5e5e;
    color: #fff;
  }

  &.disagree {
    background-color: #fff;
    color: #8b5e5e;
  }
}

/* 門檻線樣式 */
.threshold-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;

  .line {
    width: 2px;
    background-color: #c0392b;
    height: 100%;
  }

  .label {
    position: absolute;
    top: -20px;
    font-size: 12px;
    color: #c0392b;
    background: #fff;
    padding: 2px 4px;
    border-radius: 3px;
    white-space: nowrap;
    transform: translateX(-50%);
  }
}

.label-container {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #8b5e5e;
}
</style>
