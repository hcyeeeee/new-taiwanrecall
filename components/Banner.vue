<template>
  <div>
    <div class="layout_inner">
      <img srcset="../assets/banner.png" alt="USAbanner" />
    </div>
  </div>
</template>
<style scoped>
.layout_inner {
  position: relative;
  bottom: 0px;
  width: 100%;
  background-image: url('../assets/bannerbg.png');
  background-size: contain;
}

.up {
  display: none;
}

img {
  width: 100%;
  margin: auto;
  aspect-ratio: 5/2;
  max-width: 1600px;
  display: flex;
  opacity: 1;
}

@media screen and (max-width: 400px) {
  img {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    aspect-ratio: 5/2;
  }
}

@keyframes shake {
  0% {
    transform: translate(1px, 1px) rotate(0deg);
  }

  10% {
    transform: translate(-1px, -2px) rotate(-1deg);
  }

  20% {
    transform: translate(-3px, 0px) rotate(1deg);
  }

  30% {
    transform: translate(3px, 2px) rotate(0deg);
  }

  40% {
    transform: translate(1px, -1px) rotate(1deg);
  }

  50% {
    transform: translate(-1px, 2px) rotate(-1deg);
  }

  60% {
    transform: translate(-3px, 1px) rotate(0deg);
  }

  70% {
    transform: translate(3px, 1px) rotate(-1deg);
  }

  80% {
    transform: translate(-1px, -1px) rotate(1deg);
  }

  90% {
    transform: translate(1px, 2px) rotate(0deg);
  }

  100% {
    transform: translate(1px, -2px) rotate(-1deg);
  }
}

.text-shake2 {
  display: inline-block;
  font-size: 50px;
  font-weight: bold;
  font-family: "Microsoft JhengHei", serif;
  color: #E9C99D;
  text-shadow: 2px 2px 0px #2e2419, 4px 4px 2px rgba(0, 0, 0, 0.3);
  letter-spacing: 2px;
  animation: shake 0.5s infinite;
}
</style>
