<template>
</template>

<script setup>
import { inject, onBeforeUnmount } from "vue";
import { Request } from "@/axios/request";
import { LineLayer, PointLayer } from "@antv/l7";
import { useCamera } from "@/hook/useCamera";

const scene = inject("scene");
const flyPathLayer = new LineLayer({ name: "航线图", zIndex: 2 });
const flyLayer = new LineLayer({ name: "飞机图", blend: "normal", zIndex: 3 });
const flyEndLayer = new PointLayer({ name: "终点图", zIndex: 1 });
let projection;

async function init() {// 异步初始化
  scene.map.flyTo({
    center: [114.3, 30.5],zoom: 8,});
  projection = scene.map.getProjection();
  scene.map.setProjection("globe");
  scene.addImage("fly", "/src/assets/icons/fly.svg");
  const flyPath = await Request.getFlyPath();
  const flyEnd = await Request.getFlyEnd();
  flyPathLayer// 航线图
   .source(flyPath)
   .shape("arc3d")
   .size(2)
   .color("gray")
   .style({
      lineType: "dash",
      dashArray: [10, 10],
    });
  flyLayer// 飞机图
   .source(flyPath)
   .shape("arc3d")
   .size(20)
   .color("gray")
   .texture("fly")
   .animate({
      trailLength: 0.5,
      interval: 0.5,
      duration: 1,
    })
   .style({
      textureBlend: "replace",
      lineTexture: true,
      iconStep: 10,
    });
  flyEndLayer// 终点图
   .source(flyEnd)
   .shape("circle")
   .size(30)
   .animate(true)
   .color("yellow");
  scene.addLayer(flyPathLayer);
  scene.addLayer(flyLayer);
  scene.addLayer(flyEndLayer);
}
init();
onBeforeUnmount(() => {// 销毁
  scene.removeLayer(flyPathLayer);
  scene.removeLayer(flyLayer);
  scene.removeLayer(flyEndLayer);
  scene.map.setProjection(projection);
  scene.removeImage("fly");
});


</script>

<style scoped>
.btn {
  position: absolute;
  top: 200px;
  right: 200px;
}
</style>