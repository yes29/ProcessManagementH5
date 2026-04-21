<template>
  <div class="purchase-plan">
    <sn-nav title="采购计划单" left-arrow></sn-nav>
    <div class="purchase-content">
      <overview class="scroll-hide" />
      <sn-card-list
        apiPage="purchasePlan/homePage"
        @onRowClick="rowClick"
        :searchConfig="searchConfig"
        :cardConfig="{
          titleProp: 'title',
          slotStatus: 'status',
          columns: cardColumns
        }"
      >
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
          <sn-progress-bar
            v-if="row.status !== 10"
            :percentage="row.progress"
            lable="执行进度"
          ></sn-progress-bar>
          <div class="stats-row">
            <div class="stats-item">
              <span class="stats-label">预采品：</span>
              {{ row.planMaterialsCount || 0 }}
            </div>
            <div class="stats-item">
              <span class="stats-label">实采品：</span>
              {{ row.buyMaterialsCount || 0 }}
            </div>
            <div class="stats-item">
              <span class="stats-label">入库品：</span>
              {{ row.stockMaterialsCount || 0 }}
            </div>
          </div>
          <sn-table
            show-index
            :tableData="row.detailVOs || []"
            :columns="tableColunms"
          >
            <template v-slot:materialName="{ row }">
              <sn-material-tag :isFixed="row.isFixed"></sn-material-tag>
              {{ row.materialName }}
            </template>
          </sn-table>
        </template>
      </sn-card-list>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { $router } from '@/utils/common';
import { ISelect } from '@/utils/common.type';
import { getTodayDate } from '@/utils/date';
import Overview from './overview.vue';
const searchConfig = {
  type: 'sidebar',
  entity: {
    dateType: 1,
    startArrivalTime: getTodayDate(),
    endArrivalTime: getTodayDate(),
    status: ''
  },
  columns: [
    {
      type: 'daterange',
      label: '预到货',
      title: '预到货时间',
      key: 'ArrivalTime'
    },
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
    label: '制单人',
    propValue: 'createBy',
    rightLabel: '预到货',
    rightPropValue: 'arrivalTime'
  }
];
const tableColunms = [
  {
    label: '品名',
    prop: 'materialName',
    slotContent: 'materialName',
    width: '30%',
    align: 'left'
  },
  {
    label: '预采',
    prop: 'planQuantity',
    width: '20%',
    unit: 'planQuantityUnit',
    align: 'center'
  },
  {
    label: '实采',
    prop: 'buyQuantity',
    width: '20%',
    unit: 'planQuantityUnit',
    align: 'center'
  },
  {
    label: '入库',
    prop: 'stockQuantity',
    unit: 'planQuantityUnit',
    width: '20%',
    align: 'center'
  }
];

function rowClick(row: ISelect) {
  $router('detail-purchase-plan', { id: row.id });
}
</script>

<style lang="scss">
.purchase-plan {
  background: #f1f1f1;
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
}
</style>
