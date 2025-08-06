<template>
  <div class="city-container">
    <div ref="mapContainer" class="map-container"></div>
  </div>
</template>

<style scoped>
.city-container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0;
  padding: 0;
}

.map-container {
  width: 100%;
  height: 100%;
  position: relative;
}
</style>

<script setup>
import { onMounted, ref, nextTick, inject } from 'vue';
import { PointLayer, Popup, Scene } from '@antv/l7';
import { Mapbox } from '@antv/l7-maps';
import mapboxgl from 'mapbox-gl';
import data from '@/data/景点数据.json';
// 引入不同等级对应的图片
import icon5A from '@/assets/icons/5A.png';
import icon4A from '@/assets/icons/4A.png';
import icon3A from '@/assets/icons/3A.png';
import iconOther from '@/assets/icons/other.png';

const mapContainer = ref(null);
// 直接设置投影方式为墨卡托
const projectionType = 'mercator'; 
let map;

onMounted(async () => {
  try {
    await nextTick();

    if (!mapContainer.value) {
      console.error('地图容器未正确挂载');
      return;
    }

    if (!import.meta.env.VITE_TOKEN) {
      console.error('Mapbox accessToken 未配置，请检查 .env 文件');
      return;
    }
    mapboxgl.accessToken = import.meta.env.VITE_TOKEN;

    map = new mapboxgl.Map({
      container: mapContainer.value,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [103.8266, 36.0617],
      zoom: 4,
      projection: projectionType // 使用强制设置的投影方式
    });

    // 地图加载完成后调整大小
    map.on('load', () => {
      map.resize();
    });

    await new Promise((resolve) => map.on('style.load', resolve));

    const scene = new Scene({
      id: mapContainer.value,
      map: new Mapbox({
        mapInstance: map
      }),
      willReadFrequently: true,
      logoVisible: false
    });

    // 添加不同等级对应的图标
    scene.addImage('5A', icon5A);
    scene.addImage('4A', icon4A);
    scene.addImage('3A', icon3A);
    scene.addImage('other', iconOther);

    await new Promise((resolve) => scene.on('loaded', resolve));

    const imageLayer = new PointLayer()
      .source(data, {
        parser: {
          type: 'json',
          x: 'longitude',
          y: 'latitude',
        },
      })
      // 根据 level 字段动态选择图片
      .shape('level', (level) => {
        if (level === '5A') {
          return '5A';
        } else if (level === '4A') {
          return '4A';
        } else if (level === '3A') {
          return '3A';
        } else {
          return 'other';
        }
      })
      .size('level', (level) => {
        if (level === '5A') {
          return '15';
        } else {
          return '10';
        }
      })

    scene.addLayer(imageLayer);

    // 创建 Popup 实例
    const popup = new Popup({});
    scene.addPopup(popup);

    // 点击图层显示信息框
    imageLayer.on('click', (e) => {
      const { lng, lat } = e.lngLat;
      const feature = e.feature;
      const title = feature.name;
      let html = `
        <p>经度坐标: ${feature.longitude}</p>
        <p>纬度坐标: ${feature.latitude}</p>
        <p>景区等级: ${feature.level}</p>
      `;

      // 检查是否有 image 和 link
      if (feature.image) {
        html += `<p>image:<br><img src="${feature.image}" alt="景点图片" style="max-width: 100%; max-height: 200px;"></p>`;
      }
      if (feature.link) {
        html += `<p><a href="${feature.link}" target="_blank">查看详情</a></p>`;
      }

      popup.setOptions({
        title: title,
        html: html,
        lngLat: {
          lng,
          lat,
        },
      });
    });

  } catch (error) {
    console.error('加载地图数据出错:', error);
    console.error('错误堆栈:', error.stack);
  }
});
</script>