<template>
  <div></div>
</template>

<script setup>
import { inject, onMounted, onBeforeUnmount, watch } from "vue";

const scene = inject("scene");
const { map } = scene;
const isRotating = inject("isRotating"); // 注入自转状态

function rotate() {
  if (isRotating.value) {
    const center = map.getCenter();
    center.lng += 1;
    map.easeTo({
      center,
      duration: 100,
      zoom: 1,
      pitch: 0,
      bearing: 0,
      easing: (t) => t,
    });
  }
}
onMounted(() => {
  map.on("moveend", rotate);
  // 初始检查是否需要自转
  if (isRotating.value) {
    rotate();
  }
});
onBeforeUnmount(() => {
  map.off("moveend", rotate);
  map.stop();
});
// 监听 isRotating 状态变化
watch(isRotating, (newValue) => {
  if (newValue) {
    rotate();
  } else {
    map.stop();
  }
});
</script>

<style scoped>
</style>