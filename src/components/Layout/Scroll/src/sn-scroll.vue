<template>
  <!-- @mousemove="store.setFocus(false)" -->
  <!-- @click="store.setFocus(false)"
    @mousedown="store.setFocus(false)"
    :class="store.isFocus ? 'van-overflow-hidden' : ''" -->
  <div
    class="sn-scroll"
    ref="scrollView"
    :class="
      'sn-scroll_' + randomNum + (props.isOverflowHide ? ' overflow-hide' : '')
    "
    :style="{
      height: 'calc(100vh - ' + scrollHight + 'px)'
    }"
    @scroll="handleScroll"
  >
    <slot></slot>
  </div>
</template>
<script lang="ts" setup>
import { getStorage } from '@/utils/common';
import { nextTick, onActivated, ref } from 'vue';
import { useRouter } from 'vue-router';
// import { indexStore } from '@/store';
// import { getStorage } from '@/utils/common';
const router = useRouter();
const props = defineProps({
  currentClass: String,
  isNav: {
    type: Boolean,
    default: true
  },
  showTab: {
    type: Boolean,
    default: false
  },
  tabHeight: {
    type: Number,
    default: 68
  },
  filterTabs: {
    type: Boolean,
    default: false
  },
  isOverflowHide: {
    type: Boolean,
    default: false
  },
  beforeInitScrollHight: {
    type: Function,
    default: (value: number) => {
      return value;
    }
  }
});
const randomNum = Math.ceil(Math.random() * 10000);
const scrollHight = ref(0);

const emit = defineEmits(['customScroll']);
setTimeout(() => {
  initScrollHight();
}, 600);
// 预防有点节点渲染比较慢
setTimeout(() => {
  initScrollHight();
}, 1500);
onActivated(() => {
  const meta = router.currentRoute.value.meta || {};
  const scroll = document.querySelector('.sn-scroll') || ({} as any);
  if (meta && meta.keepAlive && scroll) {
    scroll.scrollTop = getStorage('page_scroll_top');
  }
});
nextTick(() => {
  window.scrollTo({
    top: 30, // 目标位置
    left: 0, // 水平位置，通常设置为0
    behavior: 'smooth' // 平滑滚动效果
  });
});
function handleScroll(e: any) {
  emit('customScroll', e);
}
function initScrollHight() {
  const currentClass = '.sn-scroll_' + randomNum;
  const parentDom: any = document.querySelector(currentClass)?.parentNode;
  if (!parentDom) return;
  const navDom: any = parentDom.querySelector('.sn-nav') || {};
  const searchDom: any = parentDom.querySelector('.filter-bar') || {};
  const btnDom: any = parentDom.querySelector('.btn-dom') || {};
  // 底部的button跟sn-page同级所以再往上一级
  const seFoDom: any =
    parentDom.parentNode.querySelector('.select-footer') || {};
  // const tabWrapDom: any =
  //   parentDom.querySelector('.sn-tab .van-tabs__wrap') || {};
  const tabDom: any = parentDom.querySelector('.sn-tab') || {};
  const scrollHide: any = document.querySelector('.scroll-hide');
  scrollHight.value = props.beforeInitScrollHight(
    (props.isNav ? navDom?.clientHeight || 0 : 0) +
      (btnDom?.clientHeight | 0) +
      (searchDom?.clientHeight | 0) +
      (scrollHide?.clientHeight | 0) +
      (props.filterTabs ? tabDom?.clientHeight | 0 : 0) +
      (seFoDom?.clientHeight | 0) +
      (props.showTab ? props.tabHeight || 0 : 0)
  );
}
</script>
<style lang="scss">
.sn-scroll {
  width: 100%;
  // z-index: 3;
  // position: absolute;
  overflow: auto;
  padding-bottom: 12px;
}
</style>
