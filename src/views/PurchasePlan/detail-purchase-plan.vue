<template>
  <div class="detail-purchase-plan" v-loading="loading">
    <sn-nav left-arrow bgColorType="primary" title="采购计划单详情"></sn-nav>
    <div class="scroll-hide">
      <sn-card
        class="header-card"
        :dataVo="dataVo"
        :columns="headerCardColumns"
        :title="dataVo.title"
      >
        <template v-slot:status="{ row }">
          <span class="status-pending">{{ row.statusName }}</span>
        </template>
      </sn-card>
      <div class="progress-card">
        <div class="stats-row">
          <div class="stats-item">
            {{ dataVo.planMaterialsCount || 0 }}
            <div class="stats-label">预采品</div>
          </div>
          <div class="stats-item">
            {{ dataVo.buyMaterialsCount || 0 }}
            <div class="stats-label">实采品</div>
          </div>
          <div class="stats-item">
            {{ dataVo.buyMaterialsCount || 0 }}
            <div class="stats-label">验收品</div>
          </div>
          <div class="stats-item">
            {{ dataVo.v || 0 }}
            <div class="stats-label">入库品</div>
          </div>
          <div class="stats-item">
            {{ dataVo.stockMaterialsCount || 0 }}
            <div class="stats-label">定价品</div>
          </div>
        </div>
        <sn-progress-bar
          :percentage="dataVo.progress"
          label="整体完成度"
        ></sn-progress-bar>
      </div>
    </div>
    <sn-card-list
      class="card-list"
      v-if="!loading"
      :searchConfig="searchConfig"
      :beforeInitScrollHight="beforeInitScrollHight"
      :listData="[...dataVo.details]"
      :cardConfig="{
        titleProp: 'materialName',
        slotStatus: 'status',
        columns: [
          {
            label: '供应商',
            leftSpan: 12,
            propValue: 'supplierName',
            rightLabel: '采购员',
            rightSpan: 12,
            rightPropValue: 'personNames'
          }
        ]
      }"
    >
      <template v-slot:status="{ row }">
        {{ row.statusName }}
      </template>
      <template v-slot:title="{ row }">
        <sn-material-tag :isFixed="row.materials?.isFixed"></sn-material-tag>
        <span class="spec" v-if="row.materials?.spec"
          >（{{ row.materials?.spec }}）</span
        >
      </template>
      <template v-slot:rightPropValue="{ row }">
        <i
          v-if="dataVo.status === 10"
          class="iconfont icon-bianji fs16 cp ml10"
          @click="editPersonNames(row)"
        ></i>
      </template>
      <template v-slot="{ row }">
        <div class="amount-purchased">
          <sn-row class="lable">
            <sn-col :span="8">预采量</sn-col>
            <sn-col :span="8">实采量</sn-col>
            <sn-col :span="8">入库量</sn-col>
          </sn-row>
          <sn-row class="value">
            <sn-col :span="8">{{ row.quantity }}{{ row.quantityUnit }}</sn-col>
            <sn-col :span="8"
              >{{ row.buyQuantity || '-' }}
              <span v-if="row.buyQuantity">{{ row.buyQuantityUnit }}</span>
            </sn-col>
            <sn-col :span="8"
              >{{ row.stockQuantity || '-' }}
              <span v-if="row.stockQuantity">{{ row.stockQuantityUnit }}</span>
            </sn-col>
          </sn-row>
        </div>
        <PurchaseDetail
          v-if="row.status !== 10"
          :detail-data="detailData"
          :default-collapsed="true"
        />
        <sn-row class="ending">
          <sn-col :span="12"> <span class="label">验收：</span> 待验收</sn-col>
          <sn-col :span="12" class="tar"
            ><span class="label">定价：</span>待定价
          </sn-col>
        </sn-row>
      </template>
    </sn-card-list>
  </div>
  <sn-button
    v-if="!loading && dataVo.status !== 0"
    type="primary"
    bottomFixed
    slotBottomBtn
  >
    <template v-slot:slotBottomBtn>
      <div class="bottom-row2" v-if="dataVo.status === 10">
        <sn-button type="gray" @click="onRevocationPlan">撤回</sn-button>
        <sn-button plain @click="onEditPlan">编辑</sn-button>
        <sn-button @click="onSubmitPlan">确认</sn-button>
      </div>
      <van-button
        v-if="dataVo.status === 20"
        class="revocation"
        @click="onRevocationPlan"
        >撤回</van-button
      >
    </template>
  </sn-button>
</template>

<script lang="ts" setup>
import SelectPopup from '@/components/Select/src/select-popup.vue';
import { $msgSuccess, $popup, $router, getUrlParams } from '@/utils/common';
import { formatDateToDot } from '@/utils/date';
import { $post } from '@/utils/request';
import { onMounted, ref } from 'vue';
import PurchaseDetail from './production-details.vue';

const dataVo = ref<any>({ details: [] });
const loading = ref(false);
// 模拟实采数据
const detailData = ref({
  purchaser: '刘光河',
  supplier: '王记批发',
  actualQuantity: '120条',
  unitPrice: '2.3元/斤',
  acceptStatus: '待验收',
  priceStatus: '待定价',
  remark: '本次采购为加急订单，优先配送，到货后第一时间通知验收。'
});

const headerCardColumns = [
  {
    leftSpan: 12,
    rightSpan: 12,
    label: '制单人',
    propValue: 'createBy',
    rightLabel: '制单日期',
    rightPropValue: 'createTimeDot'
  },
  {
    label: '预到货',
    propValue: 'arrivalTimeDot'
  }
];
const searchStatus = {
  type: 'select',
  label: '',
  key: 'status',
  title: '状态',
  multiple: false,
  apiPage: '',
  dictList: [
    { label: '待采购', value: 10 },
    { label: '待验收', value: 20 },
    { label: '待入库', value: 30 },
    { label: '待定价', value: 40 },
    { label: '已完成', value: 50 }
  ]
};
const searchConfig = {
  type: 'sidebar',
  entity: {
    status: '',
    channelIds: ''
  },
  columns: [
    {
      type: 'select',
      label: '',
      key: 'channelIds',
      title: '渠道',
      multiple: false,
      apiPage: 'purchaseChannel/list',
      dictList: []
    }
  ]
};

// 撤回
async function onRevocationPlan() {
  try {
    await $post('purchasePlan/revocation', { id: dataVo.value.id });
    $msgSuccess('撤回成功 ！');
    getPurchasePlanDetail();
  } catch (err) {
    console.log(err);
  }
}

async function onSubmitPlan() {
  try {
    await $post('purchasePlan/audit', dataVo.value);
    $msgSuccess('确认成功 ！');
    getPurchasePlanDetail();
    // console.log('res', res);
  } catch (err) {
    console.log(err);
  }
}

function onEditPlan() {
  $router('update-purchase-plan', { id: dataVo.value.id });
}

async function getPurchasePlanDetail() {
  const params = getUrlParams();
  loading.value = true;
  try {
    const res = await $post('purchasePlan/detail', { id: params.id });
    res.createTimeDot = formatDateToDot(res.createTime);
    res.arrivalTimeDot = formatDateToDot(res.arrivalTime);
    loading.value = false;
    dataVo.value = res;
    // console.log('dataVo', dataVo.value);
    if (res.status !== 10) {
      searchConfig.columns.push(searchStatus);
    }
  } catch (err) {
    loading.value = false;
    console.log(err);
  }
}

function editPersonNames(row: any) {
  $popup(SelectPopup, {
    title: '选择采购员',
    height: '48%',
    isBtn: false,
    position: 'bottom',
    dataVo: {
      title: true,
      apiCode: 'user',
      showBtn: true,
      selectedList: [{ id: row.personIds }],
      remoteApi: 'user/queryUserList',
      remoteParams: {
        status: 1,
        roleName: '采购员'
      }
    },
    onClickRow: data => {
      row.personNames = data.name;
      row.personIds = data.value;
    }
  });
}

function beforeInitScrollHight(value: number) {
  // const footerHeight = document.querySelector('.select-footer').clientHeight;
  return value + 130;
}
onMounted(() => {
  getPurchasePlanDetail();
});
</script>

<style lang="scss" scoped>
.detail-purchase-plan {
  width: 100%;
  height: 100%;
}
.header-card {
  margin: 0 !important;
  padding: 10px 18px;
  background: #07b589;
  border-radius: 0;
  border: 0;
  padding-bottom: 60px;
  :deep(.status) {
    top: -10px;
    right: -18px;
  }
  :deep(.title) {
    color: #fff;
    margin-bottom: 0;
  }
  :deep(.label) {
    color: #fff;
  }
  :deep(.value) {
    color: #fff;
    font-size: 14px;
  }
  .status-pending {
    width: 75px;
    height: 30px;
    line-height: 25px;
    background: #fff;
    border-radius: 15px 0px 0px 15px;

    font-size: 16px;
    color: #019a72;
  }
}
.progress-card {
  position: absolute;
  width: 355px;
  margin: 10px;
  height: 110px;
  margin-top: -55px;
  background: #fff;
  border-radius: 8px 8px 8px 8px;
  .progress-bar {
    border-radius: 0px 0px 8px 8px;
  }
  .stats-row {
    display: flex;
    justify-content: space-around;
    text-align: center;
    padding: 10px 0;
  }
  .stats-item {
    flex: 1;
    line-height: 16px;
    border-right: 1px solid #e6e9ee;
    font-weight: 700;
    font-size: 20px;
    color: #2d2d2d;
    line-height: 29px;
    &:last-child {
      border-right: none;
    }
  }
  .stats-label {
    font-weight: 400;
    font-size: 12px;
    color: #a3a3a3;
    line-height: 17px;
    text-align: center;
  }
}
.amount-purchased {
  margin: 3px 0 12px 0;
  background: #f3f4f6;
  border-radius: 5px;
  text-align: center;
  .lable {
    color: #a3a3a3;
    height: 36px;
    line-height: 36px;
    border-bottom: 1px solid #dddddd;
  }
  .value {
    height: 36px;
    line-height: 36px;
  }
}
.ending {
  padding-top: 8px;
  height: 44px;
  line-height: 36px;
  border-top: 1px solid #dddddd;
  color: #505050;
  .label {
    color: #a3a3a3;
  }
  .tar {
    text-align: right;
  }
}
.card-list {
  margin-top: 48px;
  padding: 12px;
  padding-bottom: 100px;
}
:deep(.info-item) {
  font-size: 14px;
}
:deep(.status) {
  top: 0 !important;
}
.spec {
  font-size: 12px;
  color: #a3a3a3;
}
.revocation {
  width: 100%;
  height: 50px;
  color: #2d2d2d;
  border-radius: 8px 8px 8px 8px;
  border: 1px solid #a3a3a3;
}
.icon-bianji {
  position: absolute;
  z-index: 99;
  right: 10px;
}
</style>
