<template>
  </template>

<script setup>
import { inject, onBeforeUnmount } from "vue";
import { PointLayer, LayerPopup } from "@antv/l7";
import { Request } from "@/axios/request";
import { useCamera } from "@/hook/useCamera";
import statsData from "@/data/省份统计.json";

const scene = inject("scene");
const { flyToCameraData } = useCamera(scene, "flyCamera");

let provinceLayer = null;
let popup = null;

async function init() {
  try {
    flyToCameraData();

    // 1. ⭐【关键改动 1】直接使用返回的数据，不再手动包装
    // Request.getFlyEnd() 应该直接返回了完整的 GeoJSON FeatureCollection 对象
    const geoJsonData = await Request.getFlyEnd();

    // --- 代码诊断 ---
    // 这是最重要的诊断步骤，检查从接口返回的真实数据结构
    console.log('从 Request.getFlyEnd() 获取到的原始数据:', geoJsonData);

    const statsMap = new Map(statsData.map(item => [item.province, item]));

    // 2. ⭐【关键改动 2】直接遍历返回数据中的 features 数组
    geoJsonData.features.forEach(feature => {
      const areaName = feature.properties.area;
      const stat = statsMap.get(areaName);
      if (stat) {
        feature.properties = { ...feature.properties, ...stat };
      }
    });

    provinceLayer = new PointLayer({ name: 'provinceBubbles', zIndex: 2 })
      // 3. ⭐【关键改动 3】直接将获取到的 GeoJSON 对象作为数据源
      .source(geoJsonData, {
        parser: {
          type: 'geojson'
        }
      })
      .shape('circle')
      .size('properties.tourism_revenue', [10, 45])
      .color('#1677FF')
      .style({
        opacity: 0.8,
        strokeWidth: 1,
        stroke: '#ffffff',
      });

    popup = new LayerPopup({
      items: [
        {
          layer: provinceLayer,
          trigger: 'click',
          fields: [
            { field: 'properties.province', formatField: () => '省份' },
            { field: 'properties.tourism_revenue', formatField: () => '旅游收入', formatValue: (val) => `${val} 亿元` },
            { field: 'properties.tourist_arrivals', formatField: () => '接待游客', formatValue: (val) => `${val} 亿人次` },
          ],
        },
      ],
    });

    scene.addLayer(provinceLayer);
    scene.addPopup(popup);

  } catch (error) {
    console.error("初始化 bridge.vue 时发生错误:", error);
  }
}

init();

onBeforeUnmount(() => {
  if (provinceLayer) {
    scene.removeLayer(provinceLayer);
  }
  if (popup) {
    scene.removePopup(popup);
  }
});
</script>

<style scoped></style>