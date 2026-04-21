<template>
  <div class="select-materials">
    <sn-nav title="采购执行-选择商品" left-arrow></sn-nav>

    <sn-card-list
      apiPage="purchasePlan/detailPage"
      :params="{
        status: '10',
        personNames: '采购员2'
      }"
      :cardConfig="{ titleProp: 'materialName' }"
      :searchConfig="{ entity: {}, columns: [] }"
      @onRowClick="rowClick"
      :beforeList="handleBeforeList"
    >
      <template v-slot:status="{ row }">
        <div class="corner-mark" :class="row.check ? 'green' : 'gray'">
          <svg viewBox="0 0 24 24" class="check-icon">
            <polyline points="20,6 9,17 4,12" />
          </svg>
        </div>
      </template>

      <template v-slot="{ row }">
        <div class="info-grid">
          <div class="info-item">
            <span>规格：</span><span>{{ row.materialSpec }}</span>
          </div>
          <div class="info-item">
            <span>预到货：</span><span>{{ row.arrivalTime }}</span>
          </div>
          <div class="info-item">
            <span>预采量：</span
            ><span v-if="row.quantity"
              >{{ row.quantity }}{{ row.quantityUnit }}</span
            >
            <span v-if="row.weight">{{ row.weight }}{{ row.weightUnit }}</span>
          </div>
          <div class="info-item">
            <span>建议价：</span><span>{{ row.price || '-' }}</span>
          </div>
        </div>
      </template>
    </sn-card-list>

    <div class="bottom-bar" v-if="selectedCount > 0">
      <div class="selected-text">
        已选择：<span class="count">{{ selectedCount }}</span> 个商品
      </div>

      <button class="btn-submit" :disabled="loading" @click="goToBuy">
        <van-loading v-if="loading" size="12px" color="#fff" />
        去实采 →
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { $router, getUrlParams } from '@/utils/common';
import { ISelect } from '@/utils/common.type';
import { computed, ref } from 'vue';

const params = getUrlParams();
const materialList = ref([]);
const loading = ref(false);
const selectedCount = computed(() => {
  return materialList.value.filter(item => item.check).length;
});

function rowClick(row: ISelect) {
  row.check = !row.check;
}
function handleBeforeList(list) {
  const processedList = list.map(item => ({
    ...item,
    check: item.id == params.id
  }));

  // 保留之前选中状态
  processedList.forEach(newItem => {
    const old = materialList.value.find(i => i.id === newItem.id);
    if (old) newItem.check = old.check;
  });

  // 追加不覆盖
  const existIds = materialList.value.map(i => i.id);
  const realNew = processedList.filter(i => !existIds.includes(i.id));
  materialList.value = [...materialList.value, ...realNew];

  return processedList;
}

function goToBuy() {
  const selectedList = materialList.value.filter(i => i.check);
  if (selectedList.length === 0) return;

  try {
    loading.value = true;
    const selectedIds = selectedList.map(item => item.id);
    $router('purchase-buy', { ids: selectedIds.join(',') });
  } finally {
    loading.value = false;
  }
}
</script>

<style lang="scss">
.select-materials {
  position: relative;
  min-height: 100vh;

  .info-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    row-gap: 6px;
    font-size: 14px;
  }

  .info-item {
    width: 48%;
    color: #666;
  }

  .info-item span:last-child {
    color: #333;
  }

  .corner-mark {
    position: absolute;
    top: -27px;
    right: -7px;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 16px 0 16px 24px;
  }

  .corner-mark.green {
    background-color: #01a872;
  }

  .corner-mark.gray {
    background-color: #94a3b8;
  }

  .check-icon {
    width: 18px;
    height: 18px;
    stroke: #fff;
    stroke-width: 3;
    fill: none;
  }

  .bottom-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 80px;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);

    .selected-text {
      font-size: 16px;
      color: #333;
      .count {
        color: #01a872;
        font-weight: bold;
      }
    }

    .btn-submit {
      background: #01a872;
      color: #fff;
      border: none;
      border-radius: 8px;
      padding: 12px 30px;
      font-size: 16px;
      display: flex;
      align-items: center;
      gap: 6px;

      &:disabled {
        opacity: 0.6;
      }
    }
  }
}
</style>
