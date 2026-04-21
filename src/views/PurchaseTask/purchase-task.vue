<template>
  <div class="purchase-task">
    <sn-nav title="采购任务单" left-arrow></sn-nav>
    <div class="purchase-content">
      <overview class="scroll-hide" />
      <sn-card-list
        apiPage="purchasePlan/detailPage"
        :params="{
          query: {
            pageNum: 1,
            pageSize: 20
          }
        }"
        :searchConfig="searchConfig"
        :cardConfig="{
          titleProp: 'materialName',
          slotStatus: 'status',
          columns: cardColumns
        }"
        :tabOptions="tabOptions"
        showSearch
        searchPlaceholder="搜索商品/供应商"
      >
        <template v-slot:title="{ row }">
          <sn-material-tag :isFixed="row.isFixed"></sn-material-tag>
          <span class="material-spec">({{ row.materialSpec }})</span>
        </template>
        <template v-slot:status="{ row }">
          <span v-if="row.status == 10" class="status-pending">{{
            row.statusName
          }}</span>
          <span v-if="row.status == 20" class="status-executing">{{
            row.statusName
          }}</span>
          <span v-if="row.status == 90" class="status-finished">{{
            row.statusName
          }}</span>
        </template>
        <template v-slot="{ row }">
          <sn-table :tableData="row ? [row] : []" :columns="tableColunms">
          </sn-table>
          <div class="footer">
            <div class="supplier-info">
              <div class="label">供应商：</div>
              <div class="value">{{ row.supplierName }}</div>
            </div>
            <sn-button
              v-if="row.status === 10"
              type="primary"
              @click="handlePurchase(row)"
              class="footer-btn"
              >去实采</sn-button
            >
          </div>
        </template>
      </sn-card-list>
    </div>
  </div>
</template>

<script lang="ts" setup>
import Overview from './overview.vue';
import { ref } from 'vue';
import { $router } from '@/utils/common';
const searchConfig = {
  type: 'sidebar',
  entity: {
    status: ''
  },
  columns: [
    {
      type: 'select',
      label: '',
      key: 'status',
      title: '状态',
      multiple: false,
      dictList: [
        { label: '待确认', value: 1 },
        { label: '待执行', value: 2 },
        { label: '执行中', value: 3 },
        { label: '已完成', value: 4 }
      ]
    }
  ]
} as any;
const cardColumns = [
  {
    label: '预到货',
    propValue: 'arrivalTime'
  }
];

const tableColunms = [
  {
    label: '预采量',
    prop: 'quantity',
    width: '30%',
    unit: 'quantityUnit',
    align: 'center',
    color: '#2D2D2D',
    fontSize: '22px',
    fontWeight: 700,
    propTow:'weight',
    unitTow:'weightUnit'
  },
  {
    label: '实采量',
    prop: 'buyQuantity',
    width: '30%',
    unit: 'buvOuantityUnit',
    align: 'center',
    color: '#019A72',
    fontSize: '22px',
    fontWeight: 700
  },
  {
    label: '实采重量',
    prop: 'buyWeight',
    unit: 'buyWeightUnit',
    width: '30%',
    align: 'center',
    color: '#019A72',
    fontSize: '22px',
    fontWeight: 700
  }
];
const tabOptions = ref([
  { title: '按商品排序', key: 'sortOrder', value: 0 },
  { title: '按供应商排序', key: 'sortOrder', value: 1 }
]);

function handlePurchase(row) {
   $router('select-materials', { id: row.id });
}
</script>

<style lang="scss">
.purchase-task {
  background: #f1f1f1;

  .scroll-hide {
    margin-bottom: 10px;
  }

  .table-header {
    background: #f3f4f6;
    border-bottom: 0 !important;
  }
  .sn-card {
    padding: 0 0 8px 0 !important;
    border: 0 !important;
    .title {
      padding: 12px 10px 0 10px;
    }
    .card-info-row {
      padding: 0 10px 5px 10px !important;
    }
  }
  .purchase-content {
    padding: 10px;
  }

  .stats-row {
    display: flex;
    justify-content: space-around;
    text-align: center;
    padding: 8px 0;
  }
  .stats-item {
    flex: 1;
    line-height: 16px;
    border-right: 1px solid #e6e9ee;
    &:last-child {
      border-right: none;
    }
  }
  .stats-label {
    color: #a3a3a3;
  }
  .progress-bar {
    border-top: 1px solid #dddddd;
  }
  .material-spec {
    font-weight: 400;
    font-size: 14px;
    color: #505050;
  }

  .sn-table {
    background: #f3f4f6;
    border-radius: 5px;
    .table-header {
      border-bottom: 1px solid #dddddd !important;
      .th {
        font-weight: 500;
        font-size: 14px;
        color: #a3a3a3;
      }
    }
  }

  .footer {
    display: flex;
    padding: 11px 17px;
    .supplier-info {
      flex: 1;
      color: #2d2d2d;
      .label {
        font-size: 14px;
      }
      .value {
        font-size: 18px;
      }
    }

    .van-button {
      border-radius: 8px;
      padding: 20px 30px !important;
    }
  }
}
</style>
