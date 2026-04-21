<template>
  <sn-nav
    :title="props.navTitle"
    :left-arrow="props.leftArrow"
    :draftsApi="props.draftsApi"
    :draftsAction="props.draftsAction"
    :more="props.more"
    @clickMoreItem="clickMoreItem"
    :beforeDraftsParams="props.beforeDraftsParams"
    v-if="props.navTitle"
  ></sn-nav>
  <van-tabs
    class="sn-tab"
    v-model:active="tabActive"
    @click-tab="handleClick"
    @change="onChange"
  >
    <van-tab
      v-for="(item, index) in props.tabOptions"
      :key="index"
      :title="item[labelKey]"
      :name="index"
    >
      <template #title>
        {{ item[labelKey] }}
        <span v-if="item.badge > 0 && !props.unCheck" class="badge">{{
          item.badge
        }}</span
        ><span v-if="item.total">({{ item.total }})</span></template
      >
      <template v-if="item.slotContent">
        <slot
          :item="item"
          v-if="tabActive == item.value"
          :name="item.slotContent"
        ></slot>
      </template>
    </van-tab>
  </van-tabs>
</template>
<script lang="ts" setup>
import { ref, watch } from 'vue';
import { showToast } from 'vant';
import { ISelect } from '@/utils/common.type';

const props = defineProps({
  navTitle: String,
  tabOptions: Object,
  more: Boolean,
  unCheck: {
    //是否显示可选择控件
    type: Boolean,
    default: false
  },
  modelValue: {
    type: Number,
    default: 0
  },
  labelKey: {
    type: String,
    default: 'title'
  },
  leftArrow: {
    type: Boolean,
    default: true
  },
  beforeDraftsParams: {
    type: Function,
    default: (params: object) => {
      return params;
    }
  },
  draftsApi: String,
  draftsAction: Object,
  apiPage: String
});
const tabActive = ref(props.modelValue || 0);
console.log('props.modelValue', tabActive);
// watch区
watch(
  () => props.modelValue,
  async (val: number) => {
    tabActive.value = Number(val);
  }
);

// emit 出去的内容
const emit = defineEmits(['onTabSelect', 'clickMoreItem', 'beforeTabSelect']);

function handleClick(item: ISelect) {
  emit('beforeTabSelect');
  // 页面待开发，不可点
  if (props.tabOptions?.[item.name].disable) {
    return showToast('开发中，未开放');
  }
  emit('onTabSelect', props.tabOptions?.[item.name]);
}

function onChange() {
  console.log('change', tabActive.value);
}

function clickMoreItem(item: any) {
  emit('clickMoreItem', item);
}
</script>
<style lang="scss">
.sn-tab {
  width: 60%;
  z-index: 2;
  // padding-bottom: 8px;
  // border-bottom: 1px solid #f5f5f5;
  .badge {
    display: inline-block;
    background: #fa5959;
    font-size: 12px;
    width: 19px;
    height: 18px;
    border-radius: 50%;
    color: #fff;
    text-align: center;
    position: absolute;
    line-height: 18px;
    top: 0;
    right: 0;
    font-weight: 400 !important;
  }

  .van-tabs__nav {
  background: none;
}
.van-tab {
  font-weight: 400;
  font-size: 16px;
  color: #a3a3a3;
}
.van-tab--active {
  color: #2d2d2d !important;
  font-weight: 700;
  font-size: 16px;
}
.van-tabs__wrap {
  height: 48px;
}
.van-tab--grow {
  height: 45px;
}
.van-tabs__line {
  width: 30px;
  height: 3px;
  background: #2d2d2d !important;
}
.sn-tab + .list-box {
  .sn-list {
    height: calc(100vh - 90px);
  }
}
}

</style>
