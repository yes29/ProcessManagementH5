<template>
  <div
    class="sn-pie-chart"
    :id="eleRandomId"
    :style="{ height: props.height }"
  ></div>
</template>

<script lang="ts" setup>
import { computed, onMounted, watch } from 'vue';
import echarts from '../../echarts';

const props = defineProps({
  height: {
    type: String,
    default: '200px'
  },
  pieData: {
    type: Array,
    default: () => []
  },
  tooltip: {
    type: Object,
    default: () => ({
      show: false, // 默认隐藏提示框
      trigger: 'item',
      formatter: '{a} <br{b}: {c} ({d}%)'
    })
  },
  legend: {
    type: Object,
    default: () => ({
      top: 0,
      right: 0,
      orient: 'vertical', // 图例垂直排列（和截图一致）
      itemWidth: 12,
      itemHeight: 12,
      textStyle: {
        color: '#333',
        fontSize: 12
      }
    })
  },
  // 环形饼图的内外半径（和截图一致）
  radius: {
    type: Array,
    default: () => ['80%', '100%']
  },
  color: {
    type: Array<string>,
    default: () => [
      '#6B48FF', // 养心菜
      '#1890FF', // 特定叶菜类
      '#8C8C8C', // 芥兰类
      '#13C2C2', // 甘蓝类
      '#52C41A', // 生菜类
      '#FAAD14', // 皇帝菜类
      '#F7BA1E', // 瓜豆类
      '#F5222D' // 其他
    ]
  },
  centerChildren: {
    type: Array<any>,
    default: () => [
      // 第一行：标题（如“种植面积”）
      {
        type: 'text',
        style: {
          text: '456',
          fontSize: 14,
          fontWeight: 500,
          fill: '#999'
        },
        // 文本居中
        x: 0,
        y: -20,
        textAlign: 'center'
      },
      // 第二行：面积数值
      {
        type: 'text',
        style: {
          text: '123',
          fontSize: 20,
          fontWeight: 600,
          fill: '#333'
        },
        x: 0,
        y: 0,
        textAlign: 'center'
      },
      // 第三行：数量
      {
        type: 'text',
        style: {
          text: '345',
          fontSize: 14,
          fontWeight: 500,
          fill: '#999'
        },
        x: 0,
        y: 20,
        textAlign: 'center'
      }
    ]
  }
});

// 计算饼图中间的总计文本配置（graphic组件）
const centerGraphic = computed(() => ({
  type: 'group',
  left: 'center',
  top: 'center',
  children: props.centerChildren
}));

const eleRandomId = 'pie_' + (Math.random() * 1000000).toString();

// 饼图配置项（新增graphic组件实现中间文本）
const getOption = () => ({
  tooltip: props.tooltip,
  legend: props.legend,
  color: props.color,
  // 新增：中间总计文本
  graphic: centerGraphic.value,
  series: [
    {
      name: '种植面积',
      type: 'pie',
      radius: props.radius,
      data: props.pieData,
      label: {
        show: false // 隐藏饼图外部的标签（和截图一致）
      },
      labelLine: {
        show: false // 隐藏标签线
      }
    }
  ]
});

// 初始化饼图
function initEchart() {
  const echartBox = document.getElementById(eleRandomId) as HTMLBaseElement;
  if (!echartBox) return;

  const myChart = echarts.init(echartBox);
  myChart.setOption(getOption());

  // 自适应窗口大小
  window.addEventListener('resize', () => {
    myChart.resize();
  });
}

// 监听数据/中间信息变化重新渲染
watch(
  [() => props.pieData, () => props.centerChildren],
  () => {
    initEchart();
  },
  { deep: true }
);

onMounted(() => {
  initEchart();
});
</script>

<style scoped>
.sn-pie-chart {
  width: 100%;
}
</style>
