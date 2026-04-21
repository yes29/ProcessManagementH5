<template>
  <div class="filter-bar">
    <div class="filter-text" @click="openFilter">
      <span v-for="(item, index) in fig.columns" :key="index">
        {{ item.label }} <span v-if="item.label">: </span>
        {{ filterText(item) }}
        <!-- 预到货：{{ filterText.dateLabel }} -->
        <van-icon name="arrow-down" class="icon-inner" />
      </span>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { $popup } from '@/utils/common';
import { IRouterQuery, ISearchConfig } from '@/utils/common.type';
import { $post } from '@/utils/request';
import { PropType, ref } from 'vue';
import FilterPopup from './filter-popup.vue';

const props = defineProps({
  searchConfig: {
    type: Object as PropType<ISearchConfig>,
    default: () => {
      return { columns: [], leftLabel: '', dateOption: null, height: '45%' };
    }
  }
});

const emit = defineEmits(['onConfirm']);
const fig = { ...props.searchConfig } as any;
const selectParams = ref<any>(props.searchConfig.entity || {});
const dateOption = props.searchConfig.dateOption || [
  { name: '今天', lastNum: 0, value: 1 },
  { name: '明天', lastNum: -1, value: 2 },
  { name: '后天', lastNum: -2, value: 3 },
  { name: '近7天', lastNum: 7, value: 4 }
];
// watch(
//   () => props.searchConfig,
//   newVal => {
//     fig.value = newVal;
//   },
//   { immediate: true, deep: true }
// );
for (const k of fig.columns) {
  if (k.type === 'select' && k.apiPage) {
    getPageList(k);
  }
}
async function getPageList(item) {
  const params = {
    query: {
      pageNum: 1,
      pageSize: 10000
    },
    entity: {
      keyword: ''
    }
  };
  const res = await $post(item.apiPage, { ...params });
  item.dictList = res;
}

function filterText(item) {
  if (item.type === 'daterange' && selectParams.value.dateType) {
    const find = dateOption.find(d => d.value == selectParams.value.dateType);
    return find ? find.name : '';
  }
  if (item.type === 'daterange' && selectParams.value[item.key]) {
    return (
      selectParams.value.beginTime?.replace(/-/g, '.') +
      ' ~ ' +
      selectParams.value.endTime?.replace(/-/g, '.')
    );
  }
  if (item.type === 'select') {
    const labelList = [];
    for (const k of item.dictList || []) {
      if (
        selectParams.value[item.key || item.id || '']
          ?.toString()
          ?.indexOf((k.value || k.id || '').toString()) != -1
      ) {
        labelList.push(k.label || k.name || k.title);
      }
    }
    if (labelList.length > 0) {
      return labelList.join(', ');
    }
    return item.defaultLabel || '全部' + item.title;
  }
  return '';
}

function openFilter() {
  fig.dateOption = dateOption;
  fig.selectParams = selectParams.value;
  $popup(FilterPopup, {
    title: '筛选',
    height: props.searchConfig.height || '45%',
    isBtn: false,
    dataVo: fig,
    position: 'bottom',
    onClickRow: (row: IRouterQuery) => {
      selectParams.value = { ...selectParams.value, ...row };
      emit('onConfirm', selectParams.value);
    },
    closePopup: (type: any) => {
      console.log('关闭了', type);
    }
  });
}
</script>
<style lang="scss" scoped>
.filter-bar {
  display: flex;
  align-items: center;
  height: 40px;
  cursor: pointer;
  .filter-text {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    color: #505050;
    .icon-inner {
      font-size: 12px;
      color: #999;
      margin-left: 4px;
    }
  }
}
</style>
