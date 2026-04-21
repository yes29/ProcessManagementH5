<template>
  <div class="sn-calendar">
    <sn-cell
      v-if="props.title"
      :class="dateValue ? '' : 'light'"
      :title="props.title"
      :value="`${props.showNearDate ? nearDate : ''} ${dateValue || '请选择'}`"
      @click="showCalendar = true"
    >
      <template #right-icon>
        <slot name="right-icon"></slot>
        <i v-if="props.isLink" class="iconfont icon-biaodansanjiao c9A9"></i>
      </template>
    </sn-cell>
    <van-calendar
      ref="calendarRef"
      v-model:show="showCalendar"
      :type="type"
      :default-date="props.modelValue ? new Date(props.modelValue) : null"
      teleport="#app"
      :min-date="new Date(props.minDate)"
      :max-date="props.maxDate"
      @confirm="onConfirm"
      @open="onOpen"
      :formatter="formatter"
    />
  </div>
</template>
<script lang="ts" setup>
import { dateReplenishZero } from '@/utils/common';
import { timestampToTime } from '@/utils/date';
import { ref } from 'vue';
const props = defineProps({
  type: {
    type: String as any,
    default: 'range'
  },
  title: String,
  showNearDate: Boolean, //日期前的【今天、明天】备注
  isLink: {
    //右指向
    type: Boolean,
    default: true
  },
  modelValue: String,
  format: String,
  slash: String,
  onConfirm: Function,
  maxDate: Date,
  minDate: {
    type: String,
    default: '2022/1/1 00:00:00'
  },
  showCalendar: {
    type: Boolean,
    default: false
  }
});
const formatter = (day: any) => {
  if (
    day.date.getTime() == new Date(new Date().toLocaleDateString()).getTime()
  ) {
    day.className = 'bottom-dot';
  }
  return day;
};
const calendarRef = ref(null) as any;
function onOpen() {
  const date = props.modelValue ? new Date(props.modelValue) : new Date();
  //滚动到日期位置
  calendarRef.value.scrollToDate(date);
}
const dateValue = ref(props.modelValue);
// 初始化 nearDate props.modelValue
const nearDate = ref('');
refreshNearDate(dateValue.value || '');
const showCalendar = ref(props.showCalendar);
const emit = defineEmits(['update:modelValue', 'change', 'blur']);

const onConfirm = (values: any) => {
  let params = {};
  // 单个日期
  if (props.type == 'single') {
    dateValue.value = timestampToTime(values);
    params = {
      value: dateValue.value
    };
  } else {
    // 日期范围
    const [start, end] = values;
    dateValue.value = `${timestampToTime(
      start,
      props.format,
      props.slash
    )} - ${timestampToTime(end, props.format, props.slash)}`;
    params = {
      startDate: timestampToTime(start),
      endDate: timestampToTime(end),
      value: dateValue.value
    };
  }
  showCalendar.value = false;
  emit('update:modelValue', dateReplenishZero(dateValue.value));
  emit('change', params);
  if (props.onConfirm) {
    props.onConfirm(params);
  }
  refreshNearDate(dateValue.value);
};
//重新赋值日期前的【今天、明天】备注
function refreshNearDate(date: string) {
  if (!props.showNearDate) return;
  //选择日期的时间戳 先把 - 转成 / 不然会有误差
  const newDate = date.split('-').join('/');
  const times = new Date(newDate).getTime();
  // 当日0点的时间戳
  const nowTimes = new Date(new Date().toLocaleDateString()).getTime();
  if (times - nowTimes == 86400000) nearDate.value = '明天';
  else if (nowTimes == times) nearDate.value = '今天';
  else nearDate.value = '';
}
</script>
<style lang="scss">
.van-calendar {
  border-radius: 4px;
  overflow: hidden;
  .van-button--primary {
    background: #00ac67;
    border: #00ac67;
  }
  .van-calendar__day--end,
  .van-calendar__day--start,
  .van-calendar__day--start-end,
  .van-calendar__day--multiple-middle,
  .van-calendar__day--multiple-selected {
    background: #00ac67;
  }
  .van-calendar__day--middle {
    color: #00a054;
  }
  .bottom-dot {
    position: relative;
    &::after {
      position: absolute;
      content: '';
      bottom: 13px;
      left: 50%;
      transform: translateX(-50%);
      height: 4px;
      width: 4px;
      border-radius: 50%;
      background: #00ac67;
    }
  }
  .van-calendar__day--selected.bottom-dot::after {
    background: #ffffff;
  }
  .van-calendar__day--middle.bottom-dot {
    background: #e9f8f2;
  }
  .van-cell {
    height: 54px;
    display: flex;
    align-items: center;
  }

  .van-calendar__footer {
    margin-bottom: 18px;
    .van-button--primary {
      background: #00ac67;
      height: 44px;
      font-size: 16px;
    }
  }
}
.sn-calendar {
  .van-cell__title {
    color: #1a1a1a;
    font-size: 16px;
    font-weight: 500;
  }
  .van-cell__value {
    color: #1a1a1a;
    font-size: 16px;
    font-weight: 500;
  }
  .light .van-cell__value {
    color: #969a9d;
    font-size: 16px;
  }
}
</style>
