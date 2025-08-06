<template>
  <div id="app">
    <!-- 当当前路由不是 city 时显示顶部组件 -->
    <top v-if="$route.name !== 'City'" />
    <!-- 当当前路由不是 city 时显示地图容器 -->
    <div id="map" v-if="$route.name !== 'City'"></div>
    <!-- 当当前路由不是 city 时显示导航按钮 -->
    <el-button v-if="$route.name !== 'City'" @click="handleDirection" class="direction">导航</el-button>
    <router-view />
    <!-- 当当前路由不是 city 时显示底部组件 -->
    <bottom 
      v-if="$route.name !== 'City'"
      @toggle-rotation="toggleRotation" 
      @stop-rotation="stopRotation"
      @switch-to-mercator="switchToMercator"
    />
  </div>
</template>

<style scoped>
#app {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0;
  padding: 0;
  overflow: hidden; /* 防止出现滚动条 */
}
</style>


<script setup>
import { useRoute } from 'vue-router';
import top from "@/components/header.vue";
import bottom from "./components/bottom.vue";
import mapboxgl from "mapbox-gl";
import Direction from "@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions.js";
import "@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions.css";
import { Mapbox, Scene } from "@antv/l7";
import { onMounted, ref, provide } from "vue";
import { useControl } from "./hook/useControl";
import { app } from "./main";
import { Request } from "./axios/request";

const route = useRoute();

let scene;
let flag = false;
let directions;
const isRotating = ref(false); // 控制地球是否自转的状态
// 控制投影方式的状态
const projectionType = ref("globe"); 

// 切换投影方式为墨卡托投影
function switchToMercator() {
  projectionType.value = "mercator";
}

// 提供 isRotating、projectionType 状态和 switchToMercator 方法供子组件使用
provide("isRotating", isRotating);
provide("projectionType", projectionType);
provide("switchToMercator", switchToMercator);


onMounted(() => {
    mapboxgl.accessToken = import.meta.env.VITE_TOKEN;
  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v11",
    center: [114.3, 30.5],
    projection: projectionType.value, // 使用投影状态
    attributionControl: false,
    locale: {
      "ScaleControl.Meters": "米",
      "ScaleControl.Kilometers": "千米",
    },
  });

  scene = new Scene({
    id: "map",
    map: new Mapbox({
      mapInstance: map,
    }),
    logoVisible: false,
  });

  app.provide("scene", scene);
  useControl(scene);

  map.on("style.load", function () {
    setFog();
    map.on("move", setFog);
  });
});

function setFog() {
  const { lng } = scene.map.getCenter();
  scene.map.setFog({
    color: `hsl(0, 0%, ${Math.abs(lng) / 360})`,
    "high-color": `hsl(0, 0%, ${Math.abs(lng) / 360})`,
  });
}

function handleDirection() {
  flag = !flag;
  if (flag) {
    directions = new Direction({
      accessToken: mapboxgl.accessToken,
      language: "zhHans",
    });
    scene.map.addControl(directions, "top-left");
  } else {
    scene.map.removeControl(directions);
  }
}

// 切换自转状态的方法
function toggleRotation() {
  isRotating.value = !isRotating.value;
}
</script>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

#map {
  width: 100%;
height: 100vh;
}


.map-container {
  width: 100%;
  height: 100vh;
}

.bottom {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  z-index: 2;
}

:deep(.l7-control-container.l7-top) {
  top: 70px;
}

:deep(.l7-control-container.l7-bottom) {
  bottom: 20px;
  color: hsl(0, 0%, 0%);
  z-index: 3;
}

:deep(.mapboxgl-ctrl-top-left) {
  top: 90px;
  left: 70px;
  z-index: 3;
}

:deep(.mapbox-directions-instructions) {
  height: 200px;
  z-index: 3;
}

:deep(.mapbox-directions-instructions::-webkit-scrollbar) {
  display: none;
  z-index: 3;
}

.direction {
  position: absolute;
  top: 170px;
  left: 10px;
  z-index: 3;
}
#logo{
  height: 300px;
  width: 100%;
}


</style>