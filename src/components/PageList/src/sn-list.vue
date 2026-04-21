<template>
  <sn-scroll class="sn-list">
    <template v-for="(item, index) in listData" :key="index">
      <sn-card-list :data="item" :cardConfig="cardConfig">
        <!-- 右上角状态的插槽 -->
        <template
          v-if="cardConfig.slotStatus"
          v-slot:[cardConfig.slotStatus]="scope"
        >
          <slot :row="scope.row" :name="cardConfig.slotStatus"></slot>
        </template>
        <!-- 卡片内容块插槽 -->
        <template
          v-if="cardConfig.slotContent"
          v-slot:[cardConfig.slotContent]="scope"
        >
          <slot :row="scope.row" :name="cardConfig.slotContent"></slot>
        </template>
        <!-- 卡片内容块后插槽 -->
        <template
          v-if="cardConfig.slotBeHindContent"
          v-slot:[cardConfig.slotBeHindContent]="scope"
        >
          <slot :row="scope.row" :name="cardConfig.slotBeHindContent"></slot>
        </template>
        <!-- 右下角插槽 -->
        <template
          v-if="cardConfig.slotBottomCorner"
          v-slot:[cardConfig.slotBottomCorner]="scope"
        >
          <slot :row="scope.row" :name="cardConfig.slotBottomCorner"></slot>
        </template>
        <!-- 卡片label插槽 -->
        <template
          v-if="cardConfig.slotLabel"
          v-slot:[cardConfig.slotLabel]="scope"
        >
          <slot :row="scope.row" :name="cardConfig.slotLabel"></slot>
        </template>
        <!-- 卡片title插槽 -->
        <template
          v-if="cardConfig.slotTitle"
          v-slot:[cardConfig.slotTitle]="scope"
        >
          <slot :row="scope.row" :name="cardConfig.slotTitle"></slot>
        </template>
        <!-- 行内容右侧的插槽 -->
        <template
          v-for="(cvc, index) in cardConfig.columns"
          v-slot:[cvc.slotContent]="scope"
        >
          <slot :row="scope.row" :name="cvc.slotContent" :index="index"></slot>
        </template>
        <!-- 卡片title下方插槽 -->
        <template
          v-for="(cvc, index) in cardConfig.info"
          v-slot:[cvc.slotInfo]="scope"
        >
          <slot :row="scope.row" :name="cvc.slotInfo" :index="index"></slot>
        </template>
        <template
          v-for="(cvc, index) in cardConfig.tableColumns"
          v-slot:[cvc.slotTable]="scope"
        >
          <slot :row="scope.row" :name="cvc.slotTable" :index="index"></slot>
        </template>
      </sn-card-list>
    </template>
  </sn-scroll>
</template>
<script lang="ts" setup>
import { getStorage, handlePageListData } from '@/utils/common';
import { $post } from '@/utils/request';
import { ref } from 'vue';
import SnCardList from './sn-card-list.vue';
const props = defineProps({
  apiPage: {
    // api 页面
    type: String,
    default: ''
  },
  listData: {
    type: Array,
    default: () => {
      return [];
    }
  },
  isSelectFooter: Boolean,
  sumRemark: String,
  btnSum: {
    type: Number,
    default: 0
  },
  btnText: {
    type: String,
    default: '下一步'
  },
  cardConfig: {
    type: Object,
    default: () => {
      return {};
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
  beforeUrlQuery: {
    // 如果产生数据拼接
    type: Function,
    default: (apiPage: object) => {
      return apiPage;
    }
  }
});

const listData = ref(props.listData) as any;
const topLoading = ref(false); //列表上方 loading
const bottomLoading = ref(false); // 列表下面 loading
const finished = ref(false); // 列表加载完成设置

const query = { pageNum: 1, pageSize: 10 };
const entity = { orgId: '' };

// 请求列表数据封装
const getDataList = async (type?: string) => {
  if (!props.apiPage) return;
  // 默认第一个orgId
  const userInfo = getStorage('userInfo');
  if (userInfo.orgId) {
    entity.orgId = props.params.orgId || userInfo.orgId;
  }
  const params = props.beforeParams({
    query: { ...query },
    entity: { ...props.params, ...entity }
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
    listData.value = [...listData.value, ...props.beforeList(data.list)];
    // 设置列表加载listFinished
    finished.value = data.total > listData.value.length ? false : true;
  } catch (error) {
    topLoading.value = false;
    bottomLoading.value = false;
  }
};

getDataList();
</script>
<style lang="scss">
.sn-list {
  padding: 10px !important;
  background: #f6f5f8;
  height: auto;
  .btn-dom {
    position: fixed;
    bottom: 0 !important;
    z-index: 22;
  }
  .van-list__finished-text {
    color: #a5a7ad;
    font-size: 12px;
    margin-bottom: 60px;
  }
}
</style>
