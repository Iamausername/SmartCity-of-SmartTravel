<template>
  <canvas ref="canvasRef"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { Chart } from 'chart.js';

const props = defineProps({
  // 接收一个完整的 Chart.js 配置对象
  chartConfig: {
    type: Object,
    required: true,
  }
});

const canvasRef = ref(null);
let chartInstance = null;

onMounted(() => {
  if (canvasRef.value) {
    // 手动创建 Chart 实例
    chartInstance = new Chart(canvasRef.value, props.chartConfig);
  }
});

// 监听配置变化，并更新图表
watch(() => props.chartConfig, (newConfig) => {
  if (chartInstance) {
    // 更新数据和配置
    chartInstance.data = newConfig.data;
    chartInstance.options = newConfig.options;
    chartInstance.update();
  }
});

// 在组件销毁前，销毁图表实例，防止内存泄漏
onBeforeUnmount(() => {
  if (chartInstance) {
    chartInstance.destroy();
  }
});
</script>