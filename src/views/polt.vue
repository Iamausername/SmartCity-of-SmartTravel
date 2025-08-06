<template>
  <div class="polt-dashboard-container">
    <div v-if="isLoading" class="loading-message">正在加载仪表盘数据...</div>
    <div v-if="error" class="error-message">{{ error }}</div>

    <div v-if="!isLoading && !error" class="dashboard-content-area">
      
      <div class="dashboard-header">
        <h1 class="dashboard-title">数据统计仪表盘</h1>
        <el-button type="primary" link @click="goHome">
          返回主界面
        </el-button>
      </div>
      
      <div class="chart-row">
        <card>
          <template #title>所有省份景点数量排名</template>
          <template #content>
            <div class="chart-wrapper">
              <Bar v-if="barChartData.datasets.length" :data="barChartData" :options="barChartOptions" />
            </div>
          </template>
        </card>
        
        <card>
          <template #title>前15省份景点数量占比</template>
          <template #content>
            <div class="chart-wrapper">
              <Pie v-if="spotCountPieData.datasets.length" :data="spotCountPieData" :options="pieChartOptions" />
            </div>
          </template>
        </card>

        <card>
          <template #title>前15省份旅游收入占比（单位：亿元）</template>
          <template #content>
            <div class="chart-wrapper">
              <PolarArea v-if="revenueRoseData.datasets.length" :data="revenueRoseData" :options="PolarAreaOptions" />
            </div>
          </template>
        </card>

        <card>
          <template #title>前15省份游客数量占比（单位：亿人次）</template>
          <template #content>
            <div class="chart-wrapper">
              <PolarArea v-if="arrivalsPieData.datasets.length" :data="arrivalsPieData" :options="PolarAreaOptions" />
            </div>
          </template>
        </card>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import card from "@/components/card.vue";
import { Bar, Pie, PolarArea } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement, RadialLinearScale } from 'chart.js';
import { useRouter } from 'vue-router';
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement, RadialLinearScale);

const provinceData = ref([]);
const isLoading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await axios.get('./src/data/省份统计.json');
    provinceData.value = response.data;
  } catch (err) {
    error.value = "加载省份统计数据失败";
    console.error(err);
  } finally {
    isLoading.value = false;
  }
});

// --- 图表配置 (完全采用你的最终版逻辑) ---

// 柱状图配置
const barChartData = computed(() => {
  if (!provinceData.value.length) return { datasets: [] };
  const sortedData = [...provinceData.value]
    // 优化：b - a 实现降序，让最多的排在图表顶部
    .sort((a, b) => b.scenic_spot_count - a.scenic_spot_count);

  return {
    labels: sortedData.map(p => p.province),
    datasets: [{
      label: '景点数量',
      backgroundColor: '#41B883',
      data: sortedData.map(p => p.scenic_spot_count),
    }]
  };
});

const barChartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  indexAxis: 'y',
  plugins: { legend: { display: false } },
  scales: {
    x: { ticks: { color: '#fff' } }, // 优化：使用亮色以保证对比度
    y: { ticks: { color: '#fff', autoSkip: false,font: { size: 5 } } } // 优化：使用亮色以保证对比度
  }
});

// 饼图通用配置
const pieChartOptions = ref({
  responsive: false,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
      labels: { color: '#ffffff', boxWidth: 12, padding: 15 }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const label = context.label || '';
          const value = context.formattedValue || '';
          let total = 0;// 计算百分比
          context.chart.data.datasets[0].data.forEach(dataValue => {
            total += dataValue;
          });
          const percentage = total > 0 ? ((context.raw / total) * 100).toFixed(1) + '%' : '0%';
          return `${label}: ${value} (${percentage})`;
        }
      }
    }
  }
});
const processPieData = (data, valueKey, topN) => {
  if (!data.length || topN === 0) return { labels: [], datasets: [] };
  const sortedData = [...data].sort((a, b) => b[valueKey] - a[valueKey]);
  const topData = sortedData.slice(0, topN);
  return {
    labels: topData.map(p => p.province),
    datasets: [{
      backgroundColor: ['#ff00ff','#8e5ea2','#e8c3b9','#c45850','#ffc107','#fd7e14','#E74C3C','#E91E63','#3cba9f','#00FF00','#00FFFF','#6495ED','#0000FF','#4682B4','#2C3E50','#95a5a6'],
      data: topData.map(p => p[valueKey]),
      borderWidth: 1,
    }]
  };
};
const PolarAreaOptions = computed(() => {//玫瑰图通用配置
  return {
    ...pieChartOptions.value,// 继承所有饼图的配置
    plugins: {
      ...pieChartOptions.value.plugins,
      legend: {
        display: false
      }
    },
    scales: {
      r: {// 网格线样式 
        grid: {
          color: 'rgba(255, 255, 255, 0.25)', 
          lineWidth: 1, 
        },
        ticks: {
          display: true, 
          color: '#ffffff',
          font: {
            weight: 'bold',
          },
          backdropColor: 'rgba(0, 0, 0, 0)', 
          backdropPadding: 4, 
          z: 1, 
          count: 5,
        }}}  
  };
});

const spotCountPieData = computed(() => processPieData(provinceData.value, 'scenic_spot_count', 15));
const revenueRoseData = computed(() => processPieData(provinceData.value, 'tourism_revenue', 15)); 
const arrivalsPieData = computed(() => processPieData(provinceData.value, 'tourist_arrivals', 15));


//回到主页面
const router = useRouter(); 
function goHome() {
  router.push('/'); 
}
</script>

<style scoped>
/* 根容器，负责全屏居中 */
.polt-dashboard-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
  pointer-events: auto;
}

/* 整个仪表盘面板的可见区域 */
.dashboard-content-area {
  display: flex;
  flex-direction: column; /* 关键：让 header 和 chart-row 垂直堆叠 */
  gap: 20px;
  max-width: 99vw;
  max-height: 95vh;
  background-color: rgba(13, 27, 42, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.18);
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}

/* 面板头部 */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  flex-shrink: 0;
}

.dashboard-title {
  font-size: 24px;
  margin: 0;
  font-weight: 600;
}

/* 横向排列的图表行 */
.chart-row {
  display: flex;
  flex-direction: row; /* 关键：让 card 水平排列 */
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 40px;
}

/* 卡片里的图表包装器 */
.chart-wrapper {
  width: 340px;
  height: 400px;
  padding-bottom: 10px;
  padding-top: 30px;
}

/* @misc{ssss7965,
    title = { 全国11970条-A级景区数据 }
    author = { Blue },
    howpublished = { \url{https://www.heywhale.com/mw/dataset/6531da6ec13bbf5e039b244a} }
    year = { 2023 }
} */
</style>