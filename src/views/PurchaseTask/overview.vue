<template>
  <div class="overview">
    <div class="overview-header">
      <div class="overview-title">今日任务</div>
      <div class="overview-date-wrap">
        <div class="overview-date">{{ dateStr }}</div>
      </div>
    </div>
    <div class="overview-row">
      <div class="overview-item">
        <div class="overview-num">{{ dataVo.planMaterialsCount || 0 }}</div>
        <div class="overview-label">待采购品</div>
      </div>
      <div class="overview-item">
        <div class="overview-num">{{ dataVo.stockMaterialsCount || 0 }}</div>
        <div class="overview-label">已完成品</div>
      </div>
    </div>

    <div class="overview-arrivalTime">
      <span class="label">预到货：</span>
      <span class="time"></span>
    </div>
  </div>
</template>

<script setup>
import { formatDateToChinese } from '@/utils/date';
import { $post } from '@/utils/request';
import { ref } from 'vue';

const dateStr = formatDateToChinese(new Date());
const dataVo = ref({
  num: 120
});
async function getHomePageTitle() {
  //删除接口
  const res = await $post('purchasePlan/homePageTitle', {});
  dataVo.value = res;
}
getHomePageTitle();
</script>

<style lang="scss" scoped>
.overview {
  background: #fff;
  border-radius: 8px;
  height: 150px;
  .overview-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 11px;
  }
  .overview-title {
    width: 105px;
    font-size: 18px;
    font-weight: 500;
    color: #2d2d2d;
    line-height: 26px;
    text-align: center;
    margin-top: 5px;
  }
  .overview-date-wrap {
    background: #ebf7f4;
    border-bottom-left-radius: 24px;
    flex: 1;
  }
  .overview-date {
    font-weight: 400;
    font-size: 14px;
    color: #13362d;
    line-height: 20px;
    padding: 8px 16px;
    text-align: right;
  }

  .overview-row {
    display: flex;
    justify-content: space-around;
    text-align: center;
    padding-bottom: 10px;
  }
  .overview-item {
    flex: 1;
    border-right: 1px solid #e6e9ee;

    &:last-child {
      border-right: none;
    }
  }
  .overview-num {
    font-weight: 700;
    font-size: 20px;
    color: #019a72;
    line-height: 29px;
  }
  .overview-label {
    font-weight: 400;
    font-size: 14px;
    color: #a3a3a3;
    line-height: 20px;
  }

  .overview-arrivalTime {
    border-top: 1px solid #e6e9ee;
    padding: 9px 13px;
    font-weight: 500;
    font-size: 14px;
    .label {
      color: #505050;
    }
    .time {
      color: #2d2d2d;
    }
  }
}
</style>
