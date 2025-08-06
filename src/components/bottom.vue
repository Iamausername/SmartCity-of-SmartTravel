<template>
  <div class="bottom">
    <div class="list">
      <div class="item" v-for="item in list" :key="item.name">
        <router-link 
          :to="{ path: item.path }"
          @click="handleItemClick(item)"
        >
          <div class="icon">
            <i :class="['iconfont', item.icon]"></i>
          </div>
          <h5>{{ item.name }}</h5>
        </router-link>
      </div>

      <el-popover popper-style="background-color: rgba(0, 0, 126, 0.384);">
        <template #reference>
          <div class="item" @click="$emit('stop-rotation')">
            <div class="icon">
              <i class="iconfont icon-chizi"></i>
            </div>
            <h5>路线测量</h5>
          </div>
        </template>
        <template #default>
          <div class="measureIcons">
            <div class="item" v-for="item in measureList" :key="item.icon">
              <router-link 
                :to="{ path: '/measure' + item.path }"
                @click="$emit('stop-rotation')"
              >
                <i :class="['iconfont', item.icon]"></i>
              </router-link>
            </div>
          </div>
        </template>
      </el-popover>
    </div>
  </div>
</template>

<script setup>
import { inject } from 'vue';
import { defineEmits } from 'vue';
import "@/assets/iconfont/iconfont.css";

// 提前定义 emit 函数
const emit = defineEmits(['toggle-rotation', 'stop-rotation', 'switch-to-mercator']);

const list = [
  {
    icon: "icon-icon_website_huabanfuben",
    name: "地球自转",
    path: "/rotate",
  },
  {
    icon: "icon-diannao",
    name: "数据统计",
    path: "/polt",
  },
  {
    icon: "icon-jianzhu",
    name: "景区概览",
    path: "/city", 
  },
  {
    icon: "icon-feiji",
    name: "航空路线",
    path: "/fly",
  },
  {
    icon: "icon-fangdajing",
    name: "范围查询",
    path: "/search",
  },
];
const measureList = [
  {
    icon: "icon-xian",
    path: "/line",
  },
  {
    icon: "icon-duobianxing",
    path: "/polygon",
  },
  {
    icon: "icon-radio-on",
    path: "/circle",
  },
  {
    icon: "icon-checkbox",
    path: "/rect",
  },
];

// 注入 switchToMercator 方法
const switchToMercator = inject('switchToMercator');

// 处理列表项点击事件
const handleItemClick = (item) => {
  if (item.name === '城市建筑' && switchToMercator) {
    switchToMercator();
  }
  if (item.name === '地球自转') {
    // 使用 emit 触发事件
    emit('toggle-rotation');
  } else {
    // 使用 emit 触发事件
    emit('stop-rotation');
  }
};

console.log('bottom 组件加载完成，list:', list);

function handleItemclick() {
  // 使用 emit 触发事件
  emit('toggle-rotation');
}
</script>

<style scoped>
.bottom {
  width: 100vw;
  height: 80px;
  position: fixed;
  bottom: 0;
  left: 0;
  background-image: url(@/assets/images/2.png);
  background-size: cover;
  transform: rotate(180deg);
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  user-select: none;
  z-index: 1;
}

.list {
  display: flex;
  transform: rotate(180deg);
  gap: 20px;
  margin-bottom: 20px;
}

.item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  width: 60px; 
}


.item a {
  color: white;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px; 
}


.icon {
  --radius: 30px;
  width: var(--radius);
  height: var(--radius);
  border-radius: 50%;
  background-color: rgba(0, 0, 255, 0.61);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.iconfont {
  font-size: 20px;
}


.item:hover .icon {
  background-color: rgba(0, 100, 255, 0.8);
}

.item:hover h5 {
  color: #ddd;
}

.item a.router-link-exact-active .icon {
  background-color: rgb(0, 213, 255);
}


.measureIcons {
  display: flex;
  width: 100%;
  justify-content: space-around;
  color: white; 
}

.measureIcons a {
  text-decoration: none;
}
</style>