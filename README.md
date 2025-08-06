# 智绘旅程
本人中地数码实习的最终项目，“智绘旅程”以三维地球为载体，通过整合和分析文旅资源数据，为旅游企业、地方文旅部门等B端用户提供高效的资源展示、数据洞察与智能对接工具。
## 核心功能
- 三维地球可视化: 基于 Mapbox GL JS 的高性能、可交互的三维地球。
- 数据统计图表: 使用 ECharts 对全国文旅数据进行多维度、可视化的宏观分析。
- 动态航线展示: 基于 AntV L7 的动态、发光的3D飞行航线。
- 空间范围查询: 在地图上通过绘制区域来交互式地查询范围内的旅游资源点。
- 地图测量工具: 提供距离、面积等多种在线空间测量功能。
- 在线路径导航: 集成 Mapbox Directions 服务，提供点到点的路径规划。
- 沉浸式城市场景: 支持加载3D模型，提供沉浸式的城市或景区概览。
## 数据来源
* 全国5A级景区名录:
    * 来源: https://www.heywhale.com/mw/dataset/6531da6ec13bbf5e039b244a
    * 描述: 包含了全国5A级景区的名称、所属省份、经纬度等信息。
    * 备注: 原始数据文件为 `src/data/from whale.xls`。

* 省级旅游经济数据:
    * 来源: [《2024中国旅游经济版图：全国31省份群像与区域差异》](https://36kr.com/p/3131136493935363)
    * 描述: 包含了各省份的年度旅游总收入、接待游客总数等宏观经济指标。
    * 备注: 原始数据文件为 `src/data/旅游情况.json`。

## 技术栈
- 前端 (Frontend)
    - 框架: [Vue 3](https://vuejs.org/) (使用 Composition API)
    - 地图引擎: [Mapbox GL JS](https://www.mapbox.com/mapbox-gl-js)
    - 地理可视化: [AntV L7](https://l7.antv.vision/)
    - 图表: [ECharts](https://echarts.apache.org/)
    - UI 组件库: [Element Plus](https://element-plus.org/)
    - 路由: [Vue Router](https://router.vuejs.org/)
    - HTTP 请求: [Axios](https://axios-http.com/)
        
- 数据处理 (Data Processing)
    - 语言: Python 3  
    - 库: Pandas
        

## 本地部署
请按照以下步骤在本地运行此项目。

### 1. 环境准备
- 安装 [Node.js](https://nodejs.org/)
- 安装 [Python 3](https://www.python.org/)  与`pandas` 库。
### 2. 克隆项目
```
git clone https://github.com/your-username/smartcity.git
cd smartcity
```

### 3. 配置环境变量
在项目根目录下，创建一个名为 `.env.local` 的文件，并添加您的 Mapbox Access Token。

### 4. 安装依赖

```
npm install
```

### 5. 生成数据文件
运行数据处理脚本，生成前端所需的标准化JSON文件。

```
python src/data/data.py
```

该脚本会读取 `src/data` 目录下的原始数据，并在 `public` 目录下生成处理好的 `景点数据.json` 和 `省份统计.json`。

### 6. 运行项目
```
npm run mock
npm run dev
```

## 项目结构 (Project Structure)

```
.
├── public/                # 静态资源与生成的数据
├── src/
│   ├── assets/            # 图片、模型、字体等静态资源
│   ├── axios/             # Axios 封装
│   ├── components/        # 全局可复用Vue组件 (如底部导航、图表)
│   ├── data/              # 原始数据与数据处理脚本
│   ├── hook/              # 自定义Vue Composition API Hooks 
│   ├── router/            # Vue Router 路由配置
│   ├── views/             # 页面级视图组件 (对应各个路由)
│   ├── App.vue            # 根组件
│   └── main.js            # 应用入口文件
├── .env.local             # 本地环境变量 (需要自行配置)
├── package.json           # 项目依赖与脚本配置
└── README.md              # 项目说明文档
```

## 许可证 (License)

本项目采用 [MIT License](https://opensource.org/licenses/MIT) 开源协议。
