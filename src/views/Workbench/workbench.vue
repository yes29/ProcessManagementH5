<template>
  <div class="workbench" v-touch:pinch="vue2action">
    <van-button type="primary" @click="handleList('purchase-plan')"
      >采购计划</van-button
    >
    <van-button type="primary" @click="handleList('purchase-task')"
      >采购任务</van-button
    >
    <van-button type="primary" @click="handleList('login')">登录</van-button>
  </div>
</template>

<script lang="ts" setup>
import { $router } from '@/utils/common';

function handleList(path: string) {  
  $router(path);
}

function vue2action(eve: any) {
  console.log('vue2action', eve);
}
</script>
<style lang="scss">
.workbench {
  margin: 20px;
  .van-button {
    margin: 5px 0 0 5px;
  }
}
.w4 {
  font-weight: 400;
}
.w5 {
  font-weight: 500;
}
.w6 {
  font-weight: 500;
}
</style>
