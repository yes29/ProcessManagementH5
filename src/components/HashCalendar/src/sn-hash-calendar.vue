<template>
  <div class="sn-hash-calendar" :class="{ 'week-view': isWeek }">
    <vue-hash-calendar
      ref="calendar"
      format="YY-MM-DD"
      picker-type="date"
      disabled-scroll="vertical"
      @change="changeCalendar"
      :show-week-view="isWeek ? true : false"
      :mark-date="[{ color: '#fff', date: props.markDate }]"
      first-day-of-month-class-name="firstDayClass"
    >
      <template #action>
        <div class="action">
          <div class="fl">
            <div class="year">{{ selectDate.slice(0, 4) }}</div>
            {{ selectDate.slice(5, 7) }}.{{ selectDate.slice(8, 10) }}
          </div>
          <div class="comBack fr" @click="returnToday">回到今天</div>
        </div>
      </template>
    </vue-hash-calendar>
    <div class="flexible" v-if="props.switchWeek" @click="clickSwitchWeek">
      <i class="iconfont" :class="isWeek ? 'icon-dakai2' : 'icon-shouqi2'"></i>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import VueHashCalendar from 'vue3-hash-calendar';
import 'vue3-hash-calendar/es/index.css';

const props = defineProps({
  switchWeek: {
    type: Boolean,
    default: false
  },
  markDate: {
    //日期标记
    type: Array,
    default: () => []
  }
});
const date = new Date();
const year = date.getFullYear(); // 2025:ml-citation{ref="1,4" data="citationList"}
const rawMonth = date.getMonth() + 1; // 原始值范围0(1月)-11(12月):ml-citation{ref="2,4" data="citationList"}
const month = String(rawMonth).padStart(2, '0'); // 补零操作 → "05":ml-citation{ref="1,4" data="citationList"}
const day = String(date.getDate()).padStart(2, '0'); // "12":ml-citation{ref="3,7" data="citationList"}
const isWeek = ref(true); // 是否周视图
const calendar = ref(null) as any; // 参考:
const emit = defineEmits(['change', 'changeIsWeek']);
const selectDate = ref('');
function changeCalendar(date: string) {
  selectDate.value = date;
  emit('change', date);
}
function clickSwitchWeek() {
  isWeek.value = !isWeek.value;
  emit('changeIsWeek');
}

function returnToday() {
  calendar.value.today();
}

function resetCalendar(date: Date) {
  calendar.value.reset(date);
}

defineExpose({ resetCalendar });
</script>

<style lang="scss">
.sn-hash-calendar {
  .firstDayClass {
    white-space: nowrap;
  }

  .calendar_content,
  .calendar_week,
  .calendar_group_li,
  .calendar_title {
    background: #03784e;
  }
  .calendar_content {
    height: 320px !important;
  }
  .calendar_group {
    height: 280px !important;
  }
  .calendar_item {
    height: 40px;
  }
  .calendar_title {
    border-bottom: 0;
    color: #fff;
    padding: 0px 15px 0px;
  }

  .calendar_day {
    color: #fff;
    width: 28px;
    height: 28px;
  }
  .calendar_week .calendar_day {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.65);
  }
  .calendar_day_today {
    background: #f9e507;
    color: #02291b;
  }
  .calendar_day_checked {
    background: #fff;
    color: #03784e;
    font-weight: 500;
  }
  .action {
    width: 100%;
    .comBack {
      height: 34px;
      line-height: 34px;
    }
    .fl {
      padding-top: 8px;
    }
    .fr {
      font-weight: 500;
      font-size: 14px;
      color: rgba(255, 255, 255, 0.65);
    }
    .year {
      display: inline-block;
      border-right: 1px solid rgba(223, 224, 228, 0.3);
      padding-right: 10px;
      margin-right: 6px;
    }
  }
  .flexible {
    margin: 0 auto;
    height: 30px;
    width: 20px;
  }
  .iconfont {
    color: #fff;
    font-size: 20px;
  }
  .calendar_dot {
    width: 4px;
    height: 4px;
    left: 47%;
    transform: translateY(-40%);
  }
  &.week-view {
    .calendar_content {
      height: 80px !important;
    }
    .calendar_group {
      height: 80px !important;
    }
  }
}
</style>
