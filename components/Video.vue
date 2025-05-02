/* eslint-disable no-undef */
<template>
  <div class="layout" id="news" data-aos="fade-up">
    <div class="titleout">
      <h2 class="title">罷免人物誌</h2>
    </div>
    <br>
    <div class="videoboxout">
      <div class="videobox">
        <iframe width="560" height="315" src="https://www.youtube.com/embed/lodJVMEPnE0?si=6ldq7kJtu7xQ1Lwo"
          title="YouTube video player" frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <div class="videobox">
        <iframe width="560" height="315" src="https://www.youtube.com/embed/9ZZLcrdNgf4?si=9K4ffCpMe9wxTNAq"
          title="YouTube video player" frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <div class="videobox">

        <iframe width="560" height="315" src="https://www.youtube.com/embed/UJI0EjLT5Ew?si=f--OZ5FzDnNGJqk5"
          title="YouTube video player" frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>

      <div class="videobox">
        <iframe width="560" height="315" src="https://www.youtube.com/embed/-a8PSJXV-_Q?si=pIZvjpuxPrXmANww"
          title="YouTube video player" frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <div class="videobox">
        <iframe width="560" height="315" src="https://www.youtube.com/embed/P_iyNvDcoqY?si=uY19ESp8OOYzhNpD"
          title="YouTube video player" frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <div class="videobox">
        <iframe width="560" height="315" src="https://www.youtube.com/embed/IqnpCSxz8AQ?si=VaPCigYgvhSvSAuO"
          title="YouTube video player" frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>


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

.videoboxout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @include pad {
    grid-template-columns: 1fr 1fr 1fr;
  }

}

.videobox {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%;
}

.videobox iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 10px;
}

.layout {

  margin: 1rem auto;
  padding: 0rem;
  max-width: 1500px;
  width: 90%;
  display: flex;
  justify-content: center;
  flex-direction: column;

  @include pad {
    padding: 1rem;
    width: 95%;
  }
}






a {
  color: black;
}

a:hover .grid_cover img {
  opacity: 1;
}

p {
  text-align: right;
  padding-right: 1rem;
}

.titleout {
  display: flex;
  align-items: center;
  width: fit-content;
  justify-content: center;
  margin: auto;

  &::before {

    content: url("/assets/textbg4.png");
    ;
  }

  &::after {

    content: url("/assets/textbg4.png");
    ;
  }
}

h2 {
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
  margin: auto;

  &::before {
    content: url("/assets/textbg4.png");
    ;
  }

  &::after {
    content: url("/assets/textbg4.png");
    ;
  }


  @include phone {

    &::before {
      content: url("/assets/textbg4.png");
      ;
    }

    &::after {
      content: url("/assets/textbg4.png");
      ;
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
</style>
