<template>
  <div class="header">
    <div class="time">
      <div class="date">{{ `${year}-${month}-${day}` }} {{ `${hour}:${minute}:${scends}` }}</div>
    </div>
  </div>
  <div class="left">
    <div class="title">智绘旅程</div>
  </div>
</template>

<script setup>
import { ref } from "vue";
const year = ref(new Date().getFullYear());
const month = ref(formatDate(new Date().getMonth() + 1));
const day = ref(formatDate(new Date().getDate()));
const hour = ref(formatDate(new Date().getHours()));
const minute = ref(formatDate(new Date().getMinutes()));
const scends = ref(formatDate(new Date().getSeconds()));
setInterval(() => {
  year.value = new Date().getFullYear();
  month.value = formatDate(new Date().getMonth() + 1);
  day.value = formatDate(new Date().getDate());
  hour.value = formatDate(new Date().getHours());
  minute.value = formatDate(new Date().getMinutes());
  scends.value = formatDate(new Date().getSeconds());
}, 1000);
function formatDate(t) {
  if (t < 10) {
    return "0" + t;
  } else {
    return t;
  }
}
</script>

    <style scoped>
  .header {
    width: 100vw;
    height: 80px;
    position: absolute;
    z-index: 99;
    top: 0px;
    left: 40px;
    background-image: url(@/assets/images/3.png);
    background-size: contain;
    background-repeat: no-repeat;
    background-position: left;
    color: rgb(255, 255, 255);
  }
  .time {
    position: absolute;
    top: 22px;
    left: 100px;
    font-family: "Times New Roman", Times, serif;
    font-size: 30px;
  }
  .left {
    width: 100vw;
    height: 80px;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 99;
    background-image: url(@/assets/images/4.png);
    background-size: contain;
    background-repeat: no-repeat;
    background-position: right;
    top: 0px;
    left: -40px;
  }
  .title {
    position: absolute;
    left: 85%;
    top:1cqh;
    transform: translateX(-50%);
    height: 80px;
    line-height: 60px;
    font-size: 35px;
    color: rgb(255, 255, 255);
  }
</style>