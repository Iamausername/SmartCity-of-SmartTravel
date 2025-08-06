<template>
  <div class="card">
    <div class="title">
      <slot name="title">标题</slot>
    </div>
    <div class="content">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.card {
  --width: 370px;
  --height: 500px;
  margin: auto 5px;
  color: white;
}

.title {
  --height: 50px;
  background-image: url(3.png);
  background-size: cover;
  background-repeat: no-repeat;
  background-position:100% 0;
  width: var(--width);
  height: var(--height);
  line-height: var(--height);
  /* padding-left: 20px; */
  text-align: center;
  margin-bottom: 20px;
}

.content {
  width: var(--width);
  min-height: 200px;
  background-image: linear-gradient(to bottom, #1e42e2a0, #3825c963);
  border-radius: 10px;
  padding: 20px;
  position: relative;
  display: flex; 
}

.content::before {
  content: "";
  display: block;
  position: absolute;
  width: 110px;
  height: 35px;
  background-image: url(@/assets/images/border.png);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  transform: rotate(180deg);
  left: 0;
  top: -8px;
}

.content::after {
  content: "";
  display: block;
  position: absolute;
  width: 110px;
  height: 35px;
  background-image: url(@/assets/images/border.png);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  right: 0;
  bottom: -8px;
}
</style>