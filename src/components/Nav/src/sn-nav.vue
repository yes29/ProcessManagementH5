<template>
  <div class="sn-nav">
    <van-nav-bar
      :class="bgColorType ? bgColorType : ''"
      @click-left="handleBack"
      :style="{ paddingTop: statusBarHeight + 'px' }"
    >
      <template #left>
        <!-- bgColorType == 'light-green' ||
              bgColorType == 'green' ||
              bgColorType == 'reseda' -->
        <i
          class="iconfont icon-toubufanhui fw_600 fs28"
          v-if="props.leftArrow"
          :class="{
            cfff: bgColorType == 'primary'
          }"
        ></i
      ></template>
      <template #title>
        <span v-if="props.title">{{ props.title }}</span>
        <slot v-else name="title"></slot>
      </template>
      <template #right>
        <!-- 草稿的气泡弹窗 -->
        <i
          class="iconfont icon-gengduo3 cp"
          v-if="props.isRightAction"
          @click="rightAction"
        ></i>
        <van-popover
          v-if="props.more"
          class="more-pop"
          v-model:show="showPopover"
          :actions="actions"
          placement="bottom-end"
          ><template #reference><i class="iconfont icon-gengduo"></i></template>
          <div class="pop-box">
            <div
              v-for="(item, index) in actions"
              :key="index"
              @click="onMoreSelect(item)"
            >
              <i :class="['iconfont', item.icon]"></i>
              <span class="text"
                >{{ item.text }}
                <span
                  v-if="
                    !item.hideTotal && index == 0 && store.draftsListTotal != -1
                  "
                  >({{ store.draftsListTotal }})</span
                ></span
              >
            </div>
          </div>
        </van-popover>
      </template>
    </van-nav-bar>
    <sn-search-input
      v-if="props.materialSearch"
      @click.stop="onSearch"
    ></sn-search-input>
    <!-- <van-search
      v-if="props.materialSearch"
      @click.stop="onSearch"
      disabled
      class="search-more"
      placeholder="搜索"
    >
      <template #left-icon>
        <i class="iconfont icon-sousuo c777 mr10"></i>
      </template>
    </van-search> -->
  </div>
</template>
<script lang="ts" setup>
import router from '@/router/index';
import {
  $popup,
  getStorage,
  removeStorage,
  uniPostMessage
} from '@/utils/common';
import { inject, reactive, ref, toRaw } from 'vue';
import { useRoute } from 'vue-router';
import DraftsList from './drafts-list.vue';
import { navStore } from './nav-store';
import MaterialSearch from './search/material-search.vue';
const props = defineProps({
  bgColorType: String,
  searchParams: Object,
  materialSearch: String, //detail | short
  isRightAction: Boolean, //右侧是否有图标
  draftsApi: String,
  isStockClick: {
    type: Boolean, //农资无库存是否可点击
    default: false
  },
  more: Boolean,
  title: {
    type: String,
    default: '标题'
  },
  leftArrow: {
    type: Boolean,
    default: true
  },
  leftMethod: {
    type: Function,
    default: () => {
      return;
    }
  },
  beforeDraftsParams: {
    type: Function,
    default: (params: object) => {
      return params;
    }
  },
  draftsAction: Object as any
});
const emit = defineEmits([
  'clickSearchRow',
  'clickMoreItem',
  'clickRightAction'
]);
const statusBarHeight = getStorage('statusBarHeight');
const closePopup = inject('closePopup') as any;
const path = getStorage('path');
const route = useRoute();
const store = navStore();
const showPopover = ref(false);
// 通过 actions 属性来定义菜单选项
const actions = reactive(
  props.draftsAction || [{ text: '草稿箱', icon: 'icon-caogao' }]
);

store.setBeforeDraftsParams(props.beforeDraftsParams);
// 如果有传草稿接口 请求接口
if (props.draftsApi) {
  store.draftsApi = toRaw(props.draftsApi);
  store.getListData();
}
// const themeVars = {
//   navBarBackgroundColor: '#00ac67',
//   navBarTextColor: '#fff',
//   navBarTitleTextColor: '#fff',
//   navBarIconColor: '#fff'
// };

function rightAction() {
  emit('clickRightAction', 'clickRightAction');
}

function handleBack() {
  if (!props.leftArrow) return;
  // 自定义的点击左侧方法
  props.leftMethod();
  const userInfo = getStorage('userInfo');
  if (closePopup) {
    return closePopup();
  }
  // 如果是app跳转h5的第一个页面 则让webView退出
  if (route.path == '/' + path) {
    removeStorage('path');
    // uniapp的退出
    uniPostMessage({
      message: '我要退出!',
      avatarId: userInfo.avatar,
      type: 'back'
    });
    router.go(-1);
  } else {
    router.go(-1);
  }
}
//'更多'弹窗草稿的事件点击
function onMoreSelect(item: any) {
  showPopover.value = false;
  if (item.text == '草稿箱') {
    $popup(DraftsList, {
      isBtn: false,
      bodyContent: '',
      height: '100%',
      position: 'right',
      config: {
        draftsApi: props.draftsApi
      }
    });
  } else {
    // 点击抛出
    emit('clickMoreItem', item);
  }
}
function onSearch() {
  $popup(MaterialSearch, {
    isBtn: false,
    bodyContent: '',
    height: '100%',
    position: 'right',
    config: {
      materialSearch: props.materialSearch || 'short',
      searchParams: props.searchParams || {},
      isStockClick: props.isStockClick
    },
    onConfirm: (row: object) => {
      emit('clickSearchRow', row);
    }
  });
}
// 定义方法给安卓端调用
// window.javacalljs = handleBack;
</script>
<style lang="scss">
.sn-nav {
  > .search-more {
    border-bottom: 0.5px solid #f0f1f3;
    padding: 2px 10px 10px;
    .van-cell {
      height: 40px;
    }
  }
  .van-nav-bar__title {
    font-weight: 600 !important;
    font-size: 20px;
  }
  .van-nav-bar__title,
  .van-nav-bar__left {
    font-size: 18px;
    font-weight: 600;
  }
  .primary {
    background: #07b589;
    .van-nav-bar__title,
    .van-nav-bar__left {
      color: #fff;
    }
  }
  .van-hairline--bottom:after {
    border: none;
  }
  .cfff {
    color: #fff;
  }
}
.more-pop {
  .van-popover__arrow {
    display: none;
  }
  .van-popover__content {
    box-shadow: 0px 0px 8px 0px rgba(136, 138, 144, 0.65) !important;
    border-radius: 4px;
    width: 180px;
  }
  .pop-box {
    padding: 18px 24px;
    color: #1a1a1a;
    div {
      height: 22px;
      display: flex;
      align-items: center;
      .text {
        font-size: 16px;
        margin-left: 18px;
      }
      i {
        font-size: 21px;
      }
    }
    div:active {
      background: #f6f6f6;
    }
  }
}
// .sn-nav + .list-box {
//   .sn-list {
//     margin-top: 46px;
//   }
// }
</style>
