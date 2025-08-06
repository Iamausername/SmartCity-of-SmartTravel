<template>
  <div class="search">
    <el-button @click="handleSearch" type="text"  style="color: #ffffff;">拉框查询</el-button>
  </div>
  <div class="displayCard" v-show="tableData.length">
    <el-table
      :data="tableData"
      style="width: 100%"
      height="200"
      @row-dblclick="handleClick"
    >
      <el-table-column prop="province" label="所在省份" />
      <el-table-column prop="name" label="景区名称" />
      <el-table-column prop="level" label="景区等级" />
    </el-table>
  </div>
</template>

<script setup>
import { inject, onBeforeUnmount, ref } from "vue";
import { DrawEvent, DrawPolygon } from "@antv/l7-draw";
import { PointLayer, Popup } from "@antv/l7"; 
import { center, featureCollection, pointsWithinPolygon } from "@turf/turf";
import { ElMessageBox, ElMessage } from "element-plus";
// 引入不同等级对应的图片
import icon5A from '@/assets/icons/5A.png';
import icon4A from '@/assets/icons/4A.png';
import icon3A from '@/assets/icons/3A.png';
import iconOther from '@/assets/icons/other.png';
// 引入 Scenic_Spot.json 文件
import data from '@/data/Scenic_Spot.json';
// 引入 Mapbox 导航控件
import MapboxDirections from '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions';
import '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions.css';

const scene = inject("scene");
let draw, spotData, spotLayer;
const tableData = ref([]);
let popup; 
let directions; // 定义导航控件

async function init() {
  scene.map.flyTo({
    center: [114.3, 30.5],
    zoom: 8,
  });
  // 使用引入的 JSON 数据
  spotData = data;
}
init();

function handleSearch() {
  if (draw) {
    draw.destroy();
  }
  draw = new DrawPolygon(scene, {
    multiple: false,
    editable: false,
  });
  draw.enable();
  draw.on(DrawEvent.Add, (e) => {
    draw.destroy();
    draw = null;
    if (spotLayer) {
      scene.removeLayer(spotLayer);
    }
    const points = pointsWithinPolygon(spotData, featureCollection([e]));
    tableData.value = points.features.map((item) => {
      return {
       ...item.properties,
        center: item.geometry.coordinates,
      };
    });
    scene.addImage('5A', icon5A);
    scene.addImage('4A', icon4A);
    scene.addImage('3A', icon3A);
    scene.addImage('other', iconOther);

    spotLayer = new PointLayer({ name: "景区点", zIndex:1 });
    spotLayer
      .source(points)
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

    scene.addLayer(spotLayer);

    // 创建 Popup 实例
    popup = new Popup({});
    scene.addPopup(popup);

    // 点击图层显示信息框
    spotLayer.on('click', (e) => {
      const { lng, lat } = e.lngLat;
      const feature = e.feature;
      const title = feature.properties.name;
      const [longitude, latitude] = feature.geometry.coordinates;
      const level = feature.properties.level;
      let html = `
        <p>景区名字: ${title}</p>
        <p>经度坐标: ${longitude}</p>
        <p>纬度坐标: ${latitude}</p>
        <p>景区等级: ${level}</p>
      `;

      // 检查是否有 image
      if (feature.properties.image) {
        html += `<p>图片:<br><img src="${feature.properties.image}" alt="景点图片" style="max-width: 100%; max-height: 200px;"></p>`;
      }
      // 检查是否有 link
      if (feature.properties.link) {
        html += `<p><a href="${feature.properties.link}" target="_blank">查看详情</a></p>`;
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
  });
}

function handleClick(row) {
  scene.map.flyTo({
    center: row.center,
    zoom: 12,
  });

  ElMessageBox.confirm(
    '是否需要导航到该景点？',
    '导航提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'question',
    }
  )
  .then(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const start = [position.coords.longitude, position.coords.latitude];
          const end = row.center;

          // 初始化导航控件
          if (!directions) {
            directions = new MapboxDirections({
              accessToken: import.meta.env.VITE_TOKEN,
              unit: 'metric',
              profile: 'mapbox/driving'
            });
            scene.map.addControl(directions, 'top-left');
          }

          // 设置导航起点和终点
          directions.setOrigin(start);
          directions.setDestination(end);
        },
        (error) => {
          ElMessage.error('获取当前位置失败，请检查定位权限或网络设置。');
          console.error('获取位置失败:', error);
        }
      );
    } else {
      ElMessage.error('您的浏览器不支持地理位置定位功能。');
    }
  })
  .catch(() => {
    // 用户点击取消，不做操作
  });
}

onBeforeUnmount(() => {
  if (draw) {
    draw.destroy();
  }
  if (spotLayer) {
    scene.removeLayer(spotLayer);
  }
  if (popup) { 
    scene.removePopup(popup);
  }
  if (directions) {
    scene.map.removeControl(directions);
  }
});
</script>

<style scoped>
.search {
  position: absolute;
  top: 170px;
  right: 9px;
  padding: 0 10px ;
  border-radius: 5px;
  background-color: rgb(0, 213, 255);
}

.displayCard {
  width: 80vw;
  position: absolute;
  z-index: 2;
  left: 50%;
  transform: translateX(-50%);
  bottom: 80px;
}

:deep(.el-table),
:deep(.el-table tr),
:deep(.el-table th),
:deep(.el-table td) {
  background-color: rgba(255, 255, 255, 0.18);
}

:deep(.el-table td.el-table__cell),
:deep(.el-table th.el-table__cell.is-leaf) {
  border-bottom: none;
}
</style>