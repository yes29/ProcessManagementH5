<template>
  <transition name="van-slide-right">
    <div class="sn-page" :style="{ height: clientHeight }">
      <sn-nav
        v-if="!props.hideNav"
        :title="props.title || ''"
        :bgColorType="props.navBgColorType"
        :materialSearch="props.materialSearch"
        :more="props.more"
        :draftsAction="props.draftsAction"
        :searchParams="props.searchParams"
        @clickSearchRow="onClickSearchRow"
        @clickRightAction="rightAction"
        :leftMethod="props.leftMethod"
        :isRightAction="props.isRightAction"
        :leftArrow="props.leftArrow"
      >
        <template #title><slot name="title"></slot> </template
      ></sn-nav>
      <slot name="tab" v-if="showTab"></slot>
      <sn-scroll
        :class="props.isPadding ? 'p12' : ''"
        :filterTabs="props.filterTabs"
        :isOverflowHide="props.isOverflowHide"
        @customScroll="handleScroll"
        :showTab="showTab"
        :tabHeight="tabHeight"
      >
        <slot v-if="showPage"></slot>
      </sn-scroll>
    </div>
  </transition>
</template>
<script lang="ts" setup>
import { getUrlParams } from '@/utils/common';
import { $post } from '@/utils/request';
import { onBeforeUnmount, onMounted, ref } from 'vue';

const props = defineProps({
  api: String,
  title: String,
  filterTabs: Boolean,
  isOverflowHide: Boolean,
  isRightAction: Boolean, //右侧是否有图标
  isPadding: Boolean,
  navBgColorType: String,
  materialSearch: String, //detail | short
  params: Object,
  more: Boolean,
  loading: Boolean,
  draftsAction: Array as any,
  searchParams: {
    type: Object,
    default: () => {
      return {};
    }
  },
  showTab: {
    type: Boolean,
    default: false
  },
  tabHeight: {
    type: Number,
    default: 68
  },
  calcHeight: {
    type: String,
    default: '80'
  },
  beforeVo: {
    type: Function,
    default: (vo: object) => {
      return vo;
    }
  },
  leftMethod: {
    type: Function,
    default: () => {
      return;
    }
  },
  hideNav: {
    type: Boolean,
    default: false
  },
  leftArrow: {
    type: Boolean,
    default: true
  }
});
// 搜索的弹窗，跳转详情页的时候需要把弹窗置于底层，关闭详情页后再置顶
onMounted(() => {
  const dom = document.querySelector('#uid_99999') as any;
  if (dom) {
    dom.querySelector('.van-overlay').style.zIndex = -1;
    dom.querySelector('.van-popup').style.zIndex = -1;
  }
});
function handleScroll(e: any) {
  emit('customScroll', e);
}
onBeforeUnmount(() => {
  // 页面销毁触发
  const dom = document.querySelector('#uid_99999') as any;
  if (dom) {
    dom.querySelector('.van-overlay').style.zIndex = 100;
    dom.querySelector('.van-popup').style.zIndex = 100;
  }
});
const emit = defineEmits([
  'clickSearchRow',
  'clickRightAction',
  'customScroll'
]);
const showPage = ref(false);
const clientHeight = ref('0'); // 输入框获取焦点问题处理

onMounted(() => {
  setTimeout(() => {
    clientHeight.value =
      (document.documentElement.clientHeight || document.body.clientHeight) +
      'px';
  });
  if (getUrlParams().id && props.api) {
    getDetail();
  } else {
    showPage.value = true;
  }
});

//预防其他弹窗还没结束关闭就获取到高度
setTimeout(() => {
  clientHeight.value =
    (document.documentElement.clientHeight || document.body.clientHeight) +
    'px';
}, 1200);

function rightAction() {
  emit('clickRightAction', 'clickRightAction');
}

async function getDetail() {
  if (!props.api) return (showPage.value = true);
  const params = props.params || { id: getUrlParams().id };
  try {
    const data = await $post(props.api ? props.api : '', params);
    const vo = data.resultList || data.resultVO;
    if (data.master) vo.master = data.master;
    props.beforeVo(vo);
    showPage.value = true;
  } catch (err) {
    console.error(err);
  }
}

function onClickSearchRow(row: object) {
  emit('clickSearchRow', row);
}

defineExpose({ getDetail });
</script>
<style lang="scss">
.sn-page {
  z-index: 0;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  backface-visibility: hidden;
  perspective: 1000;
  -webkit-overflow-scrolling: touch;
  .p12 {
    padding: 10px;
  }
}
</style>
