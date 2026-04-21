<template>
  <div class="material-search" :style="{ paddingTop: statusBarHeight + 'px' }">
    <van-search
      v-model="value"
      show-action
      placeholder="请输入关键字"
      @search="onSearch"
      @cancel="closePopup"
    >
      <template #left-icon>
        <i class="iconfont icon-sousuo fs14 mr10 c777"></i>
      </template>
    </van-search>
    <history-tags
      v-if="!value"
      :list="materialSearchData"
      @clear="onClear"
      @click="onClickTag"
    />
    <search-list
      v-show="keyword && keyword == value"
      :isStockClick="props.config.isStockClick"
      :keyword="keyword"
      :type="props.config.materialSearch"
      :searchParams="props.config.searchParams"
      @clickRow="onClickRow"
    ></search-list>
  </div>
</template>

<script lang="ts" setup>
import { getStorage, setStorage } from '@/utils/common';
import HistoryTags from './history-tags.vue';
import SearchList from './search-list.vue';
import { inject, ref } from 'vue';

const props = defineProps({
  config: {
    type: Object,
    default: () => {
      return {};
    }
  }
});
const statusBarHeight = getStorage('statusBarHeight');
const closePopup = inject('closePopup') as any;
const onConfirm = inject('onConfirm') as any;
const value = ref('');
const keyword = ref('');
const materialSearchData = ref(getStorage('materialSearchData') || []);
function onSearch(val: string) {
  if (val == '') return (keyword.value = val);
  // 搜索历史存进本地
  materialSearchData.value.unshift(val);
  materialSearchData.value = Array.from(new Set(materialSearchData.value));
  setStorage('materialSearchData', materialSearchData.value);
  //将值传给list组件
  keyword.value = val;
}
function onClear() {
  materialSearchData.value = [];
  setStorage('materialSearchData', []);
}
function onClickTag(tag: string) {
  value.value = tag;
  keyword.value = tag;
}
// 点击行事件
function onClickRow(row: object) {
  onConfirm(row);
  closePopup();
}
</script>

<style lang="scss">
.material-search {
  .van-search {
    border-bottom: 1px solid #f9f9f9;
  }
  .van-field__control {
    color: #777;
  }
  .van-search__field {
    height: 36px;
  }
  .van-search__action {
    color: #00a054;
    font-size: 16px;
    margin: 0 12px;
    padding: 0;
  }
}
</style>
