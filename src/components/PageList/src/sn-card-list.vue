<template>
  <div class="sn-card-list">
    <van-search
      v-model="searchKey"
      v-if="props.showSearch"
      :searchPlaceholder="props.searchPlaceholder"
      @search="handleSearch"
    />
    <div class="tag-filter" v-if="props.tabOptions.length > 0">
      <sn-tab
        :tabOptions="props.tabOptions"
        :draftsAction="props.draftsAction"
        :modelValue="props.defaultTabActive"
        @onTabSelect="onTabSelect"
      ></sn-tab>
      <filter-bar
        :searchConfig="props.searchConfig"
        @onConfirm="onFilterConfirm"
      ></filter-bar>
    </div>
    <div v-else>
      <filter-bar
        :searchConfig="props.searchConfig"
        @onConfirm="onFilterConfirm"
      ></filter-bar>
    </div>
    <sn-scroll
      class="sn-list"
      :beforeInitScrollHight="props.beforeInitScrollHight"
    >
      <van-pull-refresh
        v-model="topLoading"
        :disabled="!props.apiPage"
        success-text="刷新成功"
        @refresh="onRefresh"
        class="list-box"
      >
        <van-list
          v-model:loading="bottomLoading"
          :finished="finished"
          finished-text="已经到底了"
          offset="300"
          :immediate-check="false"
          @load="onLoad"
        >
          <sn-card
            :title="item[props.cardConfig.titleProp]"
            @click="onClick(item)"
            :key="index"
            :dataVo="item"
            v-for="(item, index) in tableData"
            :columns="props.cardConfig.columns"
          >
            <template v-slot:status>
              <slot name="status" :row="item"></slot>
            </template>
            <template v-slot:title>
              <slot name="title" :row="item"></slot>
            </template>
            <template v-slot:rightPropValue>
              <slot name="rightPropValue" :row="item"></slot>
            </template>

            <slot :row="item"></slot>
          </sn-card>
        </van-list>
      </van-pull-refresh>
    </sn-scroll>
  </div>
</template>
<script lang="ts" setup>
import {
  deBounce,
  filterListByConditions,
  handlePageListData
} from '@/utils/common';
import { ISearchConfig } from '@/utils/common.type';
import { $post } from '@/utils/request';
import { PropType, ref, watch } from 'vue';
import FilterBar from './filter-bar.vue';
const props = defineProps({
  searchConfig: Object as PropType<ISearchConfig>,
  beforeInitScrollHight: Function,
  cardConfig: {
    //查看详情
    type: Object,
    default: () => {
      return ;
    }
  },
  apiPage: {
    // api 页面
    type: String,
    default: ''
  },
  listData: {
    type: Array as PropType<any[]>,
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
  beforeParams: {
    type: Function,
    default: (params: object) => {
      return params;
    }
  },
  beforeList: {
    type: Function,
    default: (list: any) => {
      return list;
    }
  },
  tabOptions: {
    type: Object,
    default: () => {
      return [];
    }
  },
  draftsAction: Object,
  defaultTabActive: String, //tab默认选中
  showSearch: { type: Boolean, default: false },
  searchPlaceholder: { type: String, default: '搜索' }
});

const topLoading = ref(false);
const bottomLoading = ref(false);
const finished = ref(false);
const emit = defineEmits(['onRowClick']);
const query = { pageNum: 1, pageSize: 10 };
const entity = ref({});
const tableData = ref<any[]>(props.listData);
const searchKey = ref('');

watch(
  () => props.listData,
  newVal => {
    tableData.value = newVal;
  },
  { immediate: true, deep: true }
);

function onFilterConfirm(params) {
  entity.value = { ...entity.value, ...params };

  tableData.value = [];
  if (!props.apiPage) {
    // 通过 entity.value， 过滤props.listData数据
    tableData.value = filterListByConditions(props.listData, {
      ...entity.value
    });
  } else {
    query.pageNum = 1;
    topLoading.value = true;
    deBounce(getDataList('init'), 10);
  }
}

// 请求列表数据封装
const getDataList = async (type?: string) => {
  if (!props.apiPage) return;
  const params = props.beforeParams({
    query: { ...query },
    entity: { ...props.searchConfig.entity, ...entity.value }
  });
  if (type !== 'init') {
    bottomLoading.value = true;
  }
  try {
    //console.log('植农耘网络请求参数', params);
    const res = await $post(props.apiPage, params);
    topLoading.value = false;
    bottomLoading.value = false;
    const data = handlePageListData(res);
    tableData.value = [...tableData.value, ...props.beforeList(data.list)];
    // console.log('植农耘网络请求结果', listData.value);
    // 设置列表加载listFinished
    finished.value = data.total > tableData.value.length ? false : true;
  } catch (error) {
    console.error('list请求错误', error);
    topLoading.value = false;
    finished.value = true;
    bottomLoading.value = false;
  }
};

getDataList();

const onLoad = () => {
  if (!props.apiPage) return;
  // 加载下一页数据
  query.pageNum += 1;
  getDataList();
};

// 行点击
const onClick = (item: any) => {
  if (item.disabled) return;
  emit('onRowClick', item);
};
// 下拉加载更新
const onRefresh = () => {
  query.pageNum = 1;
  topLoading.value = true;
  tableData.value = [];
  deBounce(getDataList('init'), 10);
};

// tab标签切换
async function onTabSelect(data?: any) {
  // props.searchConfig.entity[data.key] = data.value;
  // query.pageNum = 1;
  // tableData.value = [];
  // topLoading.value = true;
  // emit('onTabSelect', data.value);
  // getDataList();
}

function handleSearch() {
  props.searchConfig.entity.keyword = searchKey.value || '';
  query.pageNum = 1;
  tableData.value = [];
  topLoading.value = true;
  getDataList();
}
</script>
<style lang="scss">
.sn-card-list {
  .sn-card {
    margin: 0 0 20px 0;
  }
  .van-list__finished-text {
    height: 80px;
    line-height: 20px;
  }
  .van-field__control {
    font-weight: 400;
    font-size: 16px;
  }
  .van-search__field {
    height: 40px;
  }
  .van-search {
    padding: 0;
    background: none;
  }
  .van-search__content {
    background: #fff;
    border: 1px solid #dddddd;
    height: 40px;
    border-radius: 5px;
  }
  .tag-filter {
    display: flex;
    justify-content: space-between;
  }
}
</style>
