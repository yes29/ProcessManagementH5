<template>
  <sn-page
    class="purchase-buy"
    v-loading="loading"
    title="采购执行"
    calc-height="0"
  >
    <div class="plan-header">
      <div class="header-top">
        <div class="stall-box">
          <span class="stall-name">{{ currentCard.supplierName }}</span>
          <span class="market-name">{{
            currentCard.supplierCategoryName
          }}</span>
        </div>

        <div class="count-box">
          <span class="current">{{ doneCount }}</span>
          <span class="split">/</span>
          <span class="total">{{ dataVo.length }}</span>
          <span class="text">个待采品</span>
        </div>
      </div>

      <div class="material-tags">
        <span
          class="tag"
          :class="{ active: activeMaterialId === item.id }"
          v-for="(item, idx) in dataVo"
          :key="idx"
          @click="selectTag(item)"
        >
          {{ item.materialName }}
        </span>
      </div>
    </div>

    <sn-card :title="currentCard.materialName">
      <template v-slot:title>
        <sn-material-tag
          :isFixed="currentCard.materials?.isFixed"
        ></sn-material-tag>
      </template>
      <div>
        <span class="label">规格：</span>
        <span class="spec">{{ currentCard.materialSpec }}</span>
      </div>

      <div>
        <span>预采量：</span>
        <span v-if="currentCard.quantity"
          >{{ currentCard.quantity }}{{ currentCard.quantityUnit }}</span
        >
        <span v-if="currentCard.weight"
          >{{ currentCard.weight }}{{ currentCard.weightUnit }}</span
        >
      </div>
      <div class="card-form">
        <van-cell title="供应商" is-link value="内容" />
        <sn-input
          v-model="currentCard.quantity"
          labelWidth="60px"
          type="number"
          label="预采量"
          unit="斤"
        />
        <sn-select
          remoteApi="user/queryUserList"
          :remoteParams="{
            orgId: userInfo.orgId,
            status: 1,
            roleName: '采购员'
          }"
          label="采购员"
          isSearch
          multiple
        />
        <sn-input
          v-model="currentCard.price"
          class="sug-price"
          labelWidth="60px"
          type="number"
          label="建议价"
          unit="元/斤"
        />
      </div>
    </sn-card>
  </sn-page>
</template>

<script lang="ts" setup>
import { getStorage, getUrlParams } from '@/utils/common';
import { $post } from '@/utils/request';
import { computed, ref } from 'vue';

const loading = ref(false);
const dataVo = ref<any[]>([]);
const userInfo = getStorage('userInfo');
const activeMaterialId = ref(null);

// 当前选中
const currentCard = computed(() => {
  return dataVo.value.find(item => item.id === activeMaterialId.value);
});

const doneCount = computed(() => {
  if (!currentCard.value) return 1;
  const index = dataVo.value.findIndex(
    item => item.id === activeMaterialId.value
  );
  return index + 1;
});
getPurchasePlanDetail();

// 点击标签切换
function selectTag(item) {
  activeMaterialId.value = item.id;
}

async function getPurchasePlanDetail() {
  const params = getUrlParams();
  loading.value = true;
  try {
    const ids = params.ids ? params.ids.split(',').map(Number) : [];
    const res = await $post('purchasePlan/detailPage', {
      query: { pageNum: 1, pageSize: ids.length },
      entity: { ids: ids }
    });
    dataVo.value = res.records;

    // 默认选中第一个
    if (dataVo.value.length) {
      activeMaterialId.value = dataVo.value[0].id;
    }
  } catch (err) {
    console.log(err);
  } finally {
    loading.value = false;
  }
}
</script>

<style lang="scss" scoped>
.purchase-buy {
  .card-form {
    padding: 10px;
    background: #f8f8f8;
    border-radius: 8px;
    :deep(.van-cell) {
      background: #f8f8f8;
      padding: 10px 2px !important;
      border-bottom: 1px solid #e6e6e6;
    }
    .sug-price :deep(.van-cell) {
      border-bottom: 0 !important;
    }
  }
  .icon-shanchu {
    position: absolute;
    right: 10px;
  }

  .plan-header {
    background: #fff;
    padding: 14px 16px;
    margin-bottom: 10px;
  }
  .header-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 12px;
  }
  .stall-box {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .stall-name {
    font-size: 22px;
    font-weight: bold;
    color: #222;
  }
  .market-name {
    font-size: 15px;
    color: #888;
  }
  .count-box {
    display: flex;
    align-items: baseline;
  }
  .current {
    font-size: 26px;
    font-weight: bold;
    color: #01a872;
  }
  .split {
    font-size: 18px;
    color: #01a872;
    margin: 0 2px;
  }
  .total {
    font-size: 18px;
    color: #01a872;
  }
  .text {
    font-size: 15px;
    color: #666;
    margin-left: 4px;
  }

  .material-tags {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    padding-bottom: 6px;
  }
  .tag {
    font-size: 15px;
    color: #666;
    white-space: nowrap;
    padding: 4px 0;
    cursor: pointer;
  }
  .tag.active {
    color: #01a872;
    border-bottom: 2px solid #01a872;
  }
}
</style>
