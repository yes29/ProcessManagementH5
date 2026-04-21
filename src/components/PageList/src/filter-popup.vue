<template>
  <div class="filter-popup">
    <template v-for="(item, index) in columns" :key="index">
      <div class="row" v-if="item.type == 'daterange'">
        <h3>{{ item.title }}</h3>
        <sn-row gutter="10">
          <sn-col
            :span="6"
            :key="index"
            v-for="(li, index) in dateOption"
            @click="onDateClick(item, li, index)"
            ><div class="item" :class="li.check ? 'active' : ''">
              {{ li.name }}
            </div></sn-col
          >
        </sn-row>
        <div class="date-row row" @click="onOpenCalendar(item)">
          <span class="label">时间范围</span>
          <span v-if="mainForm['start' + item.key]">{{
            mainForm['start' + item.key]
          }}</span>
          <span class="cAC8" v-else>开始日期</span>
          <span class="cAC8">至</span>
          <span v-if="mainForm['end' + item.key]">{{
            mainForm['end' + item.key]
          }}</span>
          <span class="cAC8" v-else>结束日期</span>
          <i class="iconfont icon-biaodansanjiao"></i>
        </div>
      </div>
      <div v-else-if="item.type == 'listrange'">
        <h3>{{ item.title }}</h3>
        <sn-row gutter="10">
          <sn-col
            :span="6"
            :key="index"
            v-for="(r, index) in item.rangeList"
            @click="onItemClick(item.rangeList, index, item.key)"
          >
            <div class="item" :class="r.check ? 'active' : ''">
              {{ r.label }}
            </div>
          </sn-col>
        </sn-row>
      </div>
      <div class="sf-list row" v-else>
        <h3>{{ item.title }}</h3>
        <sn-row gutter="10">
          <sn-col
            :span="6"
            :key="index"
            :class="item.dictList.length == 1 ? 'long' : ''"
            @click="
              item.multiple
                ? onClick(item.dictList, li, item.key)
                : onSingleClick(item.dictList, index, item.key)
            "
            v-for="(li, index) in item.dictList"
            ><div class="item" :class="li.check ? 'active' : ''">
              {{ li.name || li.label || li.title }}
            </div></sn-col
          >
        </sn-row>
      </div>
    </template>
  </div>
  <sn-button
    class="search-filtrate-page"
    :bottomFixed="true"
    :slotBottomBtn="true"
  >
    <template #slotBottomBtn>
      <sn-button type="default" size="large" @click="onReset">清空</sn-button>
      <sn-button type="primary" size="large" @click="onSubmit">确定</sn-button>
    </template>
  </sn-button>
  <van-calendar
    :default-date="defaultDate"
    v-model:show="showCalendar"
    ref="calendarRef"
    :min-date="new Date('2022/1/1 00:00:00')"
    type="range"
    @confirm="onConfirm"
    @open="onOpen"
    :formatter="formatter"
    :allow-same-day="true"
  />
</template>
<script lang="ts" setup>
import { IColumnm, ISelect } from '@/utils/common.type';
import { getLastDate } from '@/utils/date';
import { inject, onMounted, reactive, ref } from 'vue';

const props = defineProps({
  dataVo: {
    type: Object,
    default: () => {
      return {};
    }
  }
});
const showCalendar = ref(false);
const closePopup = inject('closePopup') as any;
const onClickRow = inject('onClickRow') as any;
const mainForm = ref({ ...props.dataVo.selectParams }) as any;
const columns = ref<IColumnm[]>([...props.dataVo.columns]);
const defaultDate = ref(null) as any;
const currentDateCol = ref<IColumnm>({});
const dateOption = reactive(props.dataVo.dateOption || []) as any;

onMounted(() => {
  initCheck();
});

// 初始化选中
function initCheck() {
  for (const k of columns.value) {
    for (const j of k.dictList || []) {
      if (
        mainForm.value[k.key] &&
        mainForm.value[k.key]
          .toString()
          ?.indexOf((j.value || j.id || '').toString()) != -1
      ) {
        j.check = true;
        //全部的按钮取消选中
        if (k.dictList[0].value == '') k.dictList[0].check = false;
      } else if (j.value == '') {
        j.check = true;
      } else {
        j.check = false;
      }
    }
    if (k.type === 'listrange') {
      let arr = mainForm.value[k.key as string]?.split(',') || [];
      for (let i = 0; i < k.rangeList.length; ++i) {
        k.rangeList[i].check = arr.includes(k.rangeList[i].value) || false;
      }
    }
    if (k.type === 'daterange' && mainForm.value.dateType) {
      const find = dateOption.find(d => d.value == mainForm.value.dateType);
      if (find) find.check = true;
    }
  }
}

function onItemClick(list: any, index: string | number, key: string) {
  list[index].check = !list[index].check;
  mainForm.value[key] = '';
  const res = [];
  for (let i = 0; i < list.length; ++i) {
    if (list[i].check) {
      res.push(list[i].value);
    }
  }
  mainForm.value[key] = res.join(',');
}
function onSingleClick(list: any, index: string | number, key: string) {
  list[index].check = !list[index].check;
  mainForm.value[key] = '';
  for (let i = 0; i < list.length; ++i) {
    if (i != index) {
      list[i].check = false;
    }
  }
  mainForm.value[key] = list[index].value || list[index].id;
}
// onclick 点击列表
function onClick(list: ISelect[], li: ISelect, key?: string) {
  mainForm.value[key || ''] = mainForm.value[key || '']
    ? mainForm.value[key || '']
    : [];
  if (li.value == '') {
    // 选中全部
    for (const k of list) {
      k.check = false;
    }
    li.check = true;
    mainForm.value[key || ''] = [];
  } else if (li.check) {
    // 取消选中
    li.check = false;
    const index = mainForm.value[key || ''].indexOf(li.value);
    mainForm.value[key || ''].splice(index, 1);
  } else {
    // 选中
    li.check = true;
    mainForm.value[key || ''].push(li.value);
    // 去掉全部选中
    if (list[0].value == '') list[0].check = false;
  }
}
const todayTime = new Date(new Date().toLocaleDateString()).getTime();
const formatter = (day: any) => {
  if (day.date.getTime() == todayTime) {
    day.className = 'bottom-dot';
  }
  return day;
};
const calendarRef = ref(null) as any;
function onOpen() {
  const date = mainForm['start' + currentDateCol.value.key]
    ? new Date(mainForm['start' + currentDateCol.value.key])
    : new Date();
  //滚动到日期位置
  calendarRef.value.scrollToDate(date);
  // 初始化日期选中
  if (
    mainForm.value['start' + currentDateCol.value.key] &&
    mainForm.value['end' + currentDateCol.value.key]
  ) {
    defaultDate.value = [
      new Date(mainForm.value['start' + currentDateCol.value.key]),
      new Date(mainForm.value['end' + currentDateCol.value.key])
    ];
  } else {
    defaultDate.value = [];
  }
}
// 日期范围tag选中
function onDateClick(row: any, item: any, index: string | number) {
  // 选中已选中
  if (dateOption[index].check) return;
  else {
    mainForm.value.dateType = item.value;
    //新选中
    for (const k of dateOption) k.check = false;
    dateOption[index].check = true;
    if (item.lastNum > 0) {
      mainForm.value['start' + row.key] = getLastDate(item.lastNum);
      mainForm.value['end' + row.key] = getLastDate(0);
    } else {
      mainForm.value['start' + row.key] = getLastDate(item.lastNum);
      mainForm.value['end' + row.key] = getLastDate(item.lastNum);
    }
  }
}
function onOpenCalendar(item: IColumnm) {
  currentDateCol.value = item;
  showCalendar.value = true;
}
// 日期范围选中
function onConfirm(values: any) {
  mainForm.value.dateType = '';
  const formatDate = (date: Date) =>
    `${date.getFullYear()}-${delaNum(date.getMonth() + 1)}-${delaNum(
      date.getDate()
    )}`;
  mainForm.value['start' + currentDateCol.value.key] = formatDate(values[0]);
  mainForm.value['end' + currentDateCol.value.key] = formatDate(values[1]);
  showCalendar.value = false;
  for (const k of dateOption) k.check = false;
}
function delaNum(number: number) {
  if (number < 10) return '0' + number;
  return number;
}

// 重置选中
function onReset() {
  mainForm.value = { ...props.dataVo.entity };
  onSubmit();
}

// 确定选中
function onSubmit() {
  // return console.log('initCheck', mainForm.value);
  onClickRow(mainForm.value);
  closePopup();
}
</script>
<style lang="scss">
.filter-popup {
  height: calc(90vh - 116px) !important;
  padding: 0px 12px 20px;
  overflow: auto;
  h3 {
    font-size: 16px;
    font-weight: 600;
  }
  .row {
    margin-top: 24px;
  }
  .row:first-child {
    margin-top: 0px;
  }
  .sn-row {
    margin-top: -5px;
  }
  .long > .item {
    width: 140px;
  }
  .item {
    background: #f4f5f6;
    border-radius: 2px;
    color: #63696f;
    text-align: center;
    height: 36px;
    line-height: 36px;
    margin-top: 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 3px;
  }
  .active {
    background: #edfbf3;
    color: #00a054;
  }
  .date-row {
    color: #1a1a1a;
    height: 54px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #e5e7ea;
    margin-top: 10px;
    .label {
      font-weight: 500;
    }
    .cAC8 {
      color: #c8c9cc;
    }
  }
}
.search-filtrate-page .sn-button {
  .select-footer {
    padding: 0 16px;
  }
  width: 120px;
  .van-button {
    padding: 12px 30px;
    height: 44px;
    margin-top: 6px;
  }
  &:nth-of-type(1) {
    .van-button {
      background: #f4f5f6;
      color: #1a1a1a;
      border-color: #f4f5f6;
    }
  }
  &:nth-of-type(2) {
    width: 210px;
  }
}
</style>
