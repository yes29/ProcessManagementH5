<template>
  <div
    class="sn-bar-chart"
    :id="eleRandomId"
    :style="{ height: props.height }"
  ></div>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue';
import echarts from '../../echarts';
// import { $post } from '@/utils/request';
const props = defineProps({
  barUnit: String,
  height: String,
  yAxis: Array,
  series: Array,
  legend: Object,
  dataZoom: Array,
  isSplitFont: {
    type: Boolean,
    default: false
  },
  tooltip: {
    type: Object,
    default: () => {
      return {
        trigger: 'axis',
        axisPointer: {
          // 坐标轴指示器，坐标轴触发有效
          type: 'line', // 默认为直线，可选为：'line' | 'shadow'
          lineStyle: {
            color: '#2966F5', // 指示线颜色
            width: 36, // 指示线宽度，这里设置为固定值
            opacity: 0.08,
            type: 'solid' // 线条类型，默认为实线，可选为：'solid' | 'dashed' | 'dotted'
            // 其他 lineStyle 配置项，如 opacity, shadowBlur 等
          }
        }
      };
    }
  },
  grid: {
    type: Object,
    default: () => {
      return {
        right: 10,
        left: 36,
        top: 50,
        bottom: 30
      };
    }
  },
  xdata: {
    type: Array,
    default: () => {
      return [];
    }
  },
  barData: {
    type: Array,
    default: () => {
      return [];
    }
  },
  params: {
    type: Object,
    default: () => {
      return {};
    }
  },
  beforeList: {
    type: Function,
    default: (list: any) => {
      return list;
    }
  }
});
const option = {
  xAxis: {
    type: 'category',
    data: props.xdata,
    axisTick: {
      // 不显示刻度线
      show: false
    },
    // splitLine: {
    //   show: true, // 显示刻度线
    //   lineStyle: {
    //     type: 'dashed', // 虚线类型
    //     color: '#DADEE1', // 线条颜色
    //     width: 1 // 线条宽度
    //   }
    // },
    axisLabel: {
      interval: 0,
      // 分隔字段处理
      formatter: function (value: string) {
        if (!props.isSplitFont) return value;
        //分割
        const strs = value.split('');
        let str = '';
        for (let i = 0, s; (s = strs[i++]); ) {
          str += s;
          str += '\n';
        }
        return str;
      },
      textStyle: {
        color: '#969A9D',
        fontSize: 13
      }
    },
    axisLine: {
      show: true, // 显示坐标轴轴线
      lineStyle: {
        color: '#DADEE1', // 坐标轴轴线颜色
        width: 1 // 坐标轴轴线宽度
      }
    }
    // show: false // 设置xAxis不显示
  },
  yAxis: props.yAxis,
  dataZoom: props.dataZoom,
  legend: props.legend,
  grid: props.grid,
  tooltip: props.tooltip,
  series: props.series || [
    {
      type: 'bar',
      data: props.barData,
      //显示数值
      itemStyle: {
        normal: {
          color: '#00AC67', //柱状颜色
          barWidth: 8, //柱图宽度
          label: {
            show: true, //开启数值显示
            position: 'top', //在上方显示
            textStyle: {
              //数值样式
              color: '#9A9CA5',
              fontSize: 10
            },
            formatter: function (item: any) {
              if (props.barUnit) {
                return item.value + props.barUnit;
              }
              return item.value;
            }
          }
        }
      }
    }
  ]
};
// if (props.api) {
//   getDataItem();
// }

onMounted(() => {
  // if (!props.api) {
  //   initEchart();
  // }
  initEchart();
  // console.log(props.legend);
});
// emit 出去的内容
const emit = defineEmits(['barClick']);
const eleRandomId = 'ele_' + (Math.random() * 1000000).toString();
// 初始化地图对象
function initEchart() {
  // 接下来的使用，初始化图表，设置配置项
  const echartBox = document.getElementById(eleRandomId) as HTMLBaseElement;
  const myChart = echarts.init(echartBox);
  // console.log(option);
  myChart.setOption(option);
  // 绑定事件 都是小写
  myChart.on('click', function (params) {
    // 控制台打印数据的名称
    emit('barClick', params);
  });
}
// async function getDataItem() {
//   try {
//     const res = await $post(props.api, props.params);
//     option.series[0].data = props.beforeList(res.data);
//     initEchart();
//   } catch (err) {
//     console.log(err);
//   }
// }
</script>

<style>
.sn-bar-chart {
  width: 100%;
  height: 250px;
}
</style>
