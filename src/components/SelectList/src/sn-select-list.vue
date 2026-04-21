<template>
  <div class="sn-select-list">
    <div :class="{ content: true }" v-if="showSidebar">
      <sidebar
        :sidebarApi="props.sidebarApi"
        :sidebarParams="{ ...store.sidebarParams, ...props.sidebarParams }"
        :sidebarBeforeList="props.sidebarBeforeList"
        :searchKey="props.searchKey"
        :unCheck="props.unCheck"
      />
      <list-main
        :listApi="props.listApi"
        :listParams="props.listParams"
        :disabledKey="props.disabledKey"
        :listBeforeParams="props.listBeforeParams"
        :listBeforeList="props.listBeforeList"
        :status="props.status"
        :radio="props.radio"
        :unCheck="props.unCheck"
        :disabledFunc="props.disabledFunc"
        @onSelect="onSelect"
      >
        <template v-slot:subtitle="scope">
          <slot name="subtitle" :row="scope.row"></slot>
        </template>
        <template v-slot:right="scope">
          <slot name="right" :row="scope.row"></slot>
        </template>
        <template v-slot:status="scope">
          <slot name="status" :row="scope.row"></slot>
        </template>
      </list-main>
      <sn-button
        :bottomFixed="true"
        v-if="!props.radio"
        :sum="store.checked.length"
        :listBtnText="listBtnText"
        @click="handleClick"
      />
    </div>
    <div class="placeholder" v-if="store.sidebarData.length == 0">
      {{ store.pageLoading ? '加载中' : '暂无数据' }}
    </div>
  </div>
  <div v-show="store.pageLoading" class="page-loading">
    <van-loading size="40" />
  </div>
</template>
<script lang="ts" setup>
import { getStorage } from '@/utils/common';
import { $post } from '@/utils/request';
import { inject, onBeforeMount, ref, toRaw, watch } from 'vue';
import ListMain from './list-main.vue';
import { handleSearch } from './methods';
import { selectStore } from './select-store';
import { selectListProps } from './select.type';
import Sidebar from './sidebar.vue';
// import { watch } from 'vue';
const store = selectStore(); // select状态管理
const props = defineProps({
  ...selectListProps
});
store.sidebarParams = {};
const tabActive = ref(0) as any;
watch(
  //处理接收查询的点击数据
  () => props.searchData,
  (value: any) => {
    // 单选
    if (props.radio) {
      onSelect(value);
      return;
    }
    // 多选
    tabActive.value = value.dictVal - 1;
    handleSearch(value);
  }
);
const userInfo = getStorage('userInfo');
const closePopup = inject('closePopup') as any;
const emit = defineEmits(['onSumbit', 'update:modelValue']);
const showTabs = ref(false);
const showSidebar = ref(true);

// 初始化
store.checked = toRaw(props.modelValue);
store.sidebarActive = 0;
store.searchKey = toRaw(props.searchKey);
store.badgeObj = new Map();
store.checkedObj = new Map();
// 处理checked id数组 拿到原数据
getCheckData(store.checked);
async function getCheckData(checked: number[]) {
  if (checked.length < 1) return;
  const res = await $post(props.initListApi || props.listApi || '', {
    orgId: userInfo.orgId,
    dataParams: { ids: checked }
  });
  for (const k of res) {
    k.value = k.dictVal == '10' ? k.id : k.dictVal;
    let key = k[store.searchKey];
    // 农资取的是ancestors的第二个id(分类id)与sidebarList关联，需要额外处理
    if (props.searchKey == 'categoryId') {
      key = k.ancestors.split(',')[2];
      const parentId = k.ancestors.split(',')[1];
      // console.log('k', k);
      // 农资需要存农资类型的badge
      store.badgeObj.set(
        parentId,
        store.badgeObj.has(parentId) ? store.badgeObj.get(parentId) + 1 : 1
      );
    }
    store.checkedObj.set(k.id, k);
    // badgeObjMap对象初始化badge
    const flag = store.badgeObj.has(key);
    store.badgeObj.set(key, flag ? store.badgeObj.get(key) + 1 : 1);
  }
}
onBeforeMount(() => {
  store.clearData();
});

// 单选的item抛出
function onSelect(item: any) {
  store.checked = item.id;
  emit('onSumbit', [], item);
  if (props.submitClose) closePopup();
}
function handleClick() {
  emit('onSumbit', store.checked, store.checkedObj);
  // console.log('抛出来數據', store.checkedObj);
  if (props.submitClose) closePopup();
}
</script>
<style lang="scss">
.sn-select-list {
  .sn-tab {
    .van-tab {
      color: #777;
    }
    .van-tab--active {
      color: #00a054 !important;
    }
  }
  .content {
    display: flex;
  }
  .content.showTabs .list-main {
    height: calc(100vh - 93px) !important;
  }
  .van-sidebar-item {
    width: 105px;
    height: 48px;
    line-height: 48px;
    padding: 0px;
    margin: 0px;
    font-weight: 500;
    text-align: center;
    background: none;
    .van-badge {
      background: #fa5959;
      word-break: normal;
    }
    .van-sidebar-item--select:before {
      width: 4px;
      height: 24px;
      margin-left: 6px;
    }
    .van-badge--top-right {
      top: 23px !important;
      right: -10px;
    }
  }
  .van-sidebar-item--select,
  .van-sidebar-item--select:active {
    background: #fff;
    color: #00a054;
  }
  .van-sidebar-item--select:before {
    background: #00ac67;
    border-radius: 3px;
    width: 3px;
    height: 22px;
  }
  .placeholder {
    position: fixed;
    top: 300px;
    left: 50%;
    transform: translateX(-30%);
    color: #939393;
  }
  .list-main {
    padding-bottom: 170px;
  }
}
.page-loading {
  position: fixed;
  left: 47%;
  top: 37%;
  z-index: 10;
}
</style>
