<template>
</template>

<script setup>
import { useRoute, onBeforeRouteUpdate } from "vue-router";
import { DrawLine, DrawPolygon, DrawCircle, DrawRect } from "@antv/l7-draw";
import { inject, onBeforeUnmount } from "vue";

const route = useRoute();
let draw;
const scene = inject("scene");

function initDraw(type) {
  if (draw) {
    draw.destroy();
    draw = null;
  }
  switch (type) {
    case "line":
      draw = new DrawLine(scene, {
        distanceOptions: {},
      });
      break;
    case "polygon":
      draw = new DrawPolygon(scene, {
        distanceOptions: {},
        areaOptions: {},
      });
      break;
    case "circle":
      draw = new DrawCircle(scene, {
        distanceOptions: {},
        areaOptions: {},
      });
      break;
    case "rect":
      draw = new DrawRect(scene, {
        distanceOptions: {},
        areaOptions: {},
      });
      break;
    default:
      break;
  }
  draw.enable();
}

initDraw(route.params.type);

onBeforeRouteUpdate((to) => {
  initDraw(to.params.type);
});

onBeforeUnmount(() => {
  draw.destroy();
  draw = null;
});
</script>

<style scoped>
</style>