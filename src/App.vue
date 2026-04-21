<template>
  <config-provider :theme-vars="themeVars">
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component
          :is="Component"
          :key="$route.path"
          v-if="route.meta.keepAlive"
        />
      </keep-alive>
      <component
        :is="Component"
        :key="$route.path"
        v-if="!route.meta.keepAlive"
      />
    </router-view>

    <van-tabbar
      class="layout-tabbar"
      route
      v-if="['HomePage', 'Workbench', 'PersonalCenter'].includes(route.name)"
    >
      <van-tabbar-item name="HomePage" icon="home-o" :to="{ name: 'HomePage' }"
        >首页</van-tabbar-item
      >
      <van-tabbar-item
        name="Workbench"
        icon="friends-o"
        :to="{ name: 'Workbench' }"
        >工作台</van-tabbar-item
      >
      <van-tabbar-item
        name="PersonalCenter"
        icon="setting-o"
        :to="{ name: 'PersonalCenter' }"
        >我的</van-tabbar-item
      >
    </van-tabbar>
  </config-provider>
</template>
<script lang="ts" setup>
import { getStorage } from '@/utils/common';
import { ConfigProvider } from 'vant';
import { useRoute } from 'vue-router';
import router from './router/index';
import {
  // clientHeight,
  getUrlParams,
  removeStorage,
  setStorage,
  themeVars,
  uniPostMessage
} from './utils/common';

const route = useRoute();

const parmas = getUrlParams();

//获取token
if (parmas.token) {
  setStorage('token', parmas.token);
}
if (parmas.userInfo) {
  setStorage('userInfo', JSON.parse(parmas.userInfo));
}
if (parmas.statusBarHeight) {
  setStorage('statusBarHeight', parmas.statusBarHeight || 0);
}
if (parmas.keyboardHeight) {
  setStorage('keyboardHeight', parmas.keyboardHeight || 0);
}
if (parmas.path) {
  setStorage('path', parmas.path);
}
if (parmas.linkSource) {
  // 数据来源
  setStorage('linkSource', parmas.linkSource);
}

function handleBack() {
  // 处理安卓物理返回键
  const path = getStorage('path');
  // console.log('route.path === path', route.path, path);
  if (document.querySelector('.sn-popup')) {
    // console.log('1');
  } else if (route.path === '/' + path) {
    // console.log('2');
    removeStorage('path');
    // uniapp的退出
    uniPostMessage({
      message: '我要退出!',
      type: 'back'
    });
    // }
  } else {
    // console.log('3');
    router.go(-1);
  }
}
window.onBackPress = handleBack;
</script>
<style>
html,
body,
#app {
  /* font-family: 'PingFang SC', 'Source Han Sans CN', Helvetica, Arial, sans-serif; */
  font-family: Source Han Sans, Source Han Sans, 'PingFang SC', Helvetica, Arial,
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #1a1a1a;
  margin: 0;
  padding: 0;
  background: #f4f5f6;
  perspective: 1000;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  font-size: 14px;
  border-bottom: 0.5px solid #dcdee1;
}

.van-config-provider {
  overflow: hidden;
  width: 100%;
  height: 100vh;
}
</style>
