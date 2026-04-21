<template>
  <sn-page
    class="update-purchase-plan"
    v-loading="loading"
    title="采购计划单编辑"
    calc-height="0"
  >
    <div class="section-title">
      <span class="title-line"></span>
      <span class="title-text">基础信息</span>
    </div>

    <sn-card
      :title="dataVo.title"
      :dataVo="dataVo"
      :columns="[
        {
          label: '制单人',
          propValue: 'createBy',
          rightLabel: '制单日期',
          rightPropValue: 'createTimeDot'
        }
      ]"
    >
      <sn-row class="card-info-row">
        <div class="info-item">
          <span class="label">预到货：</span>
          <span class="value">
            <sn-circle-calendar
              v-model="dataVo.arrivalTimeDot"
              @open="handleCalendarOpen"
            />
          </span>
        </div>
      </sn-row>
    </sn-card>
    <div class="section-title">
      <span class="title-line"></span>
      <span class="title-text">采购计划明细</span>
    </div>
    <sn-card
      :title="item.materialName"
      :key="index"
      v-for="(item, index) in dataVo.details"
    >
      <template v-slot:title>
        <sn-material-tag :isFixed="item.materials?.isFixed"></sn-material-tag>
        <span class="spec" v-if="item.materials?.spec"
          >（{{ item.materials?.spec }}）</span
        >
        <i
          class="iconfont icon-bianji fs16 cp ml10"
          @click="editMaterialRelName(item)"
        ></i>
        <i
          class="iconfont icon-shanchu fs20 cp"
          @click="detailDemoveItem(item)"
        ></i>
      </template>
      <div class="card-form">
        <sn-cell-item
          label="供应商"
          :value="item.supplierName || item.supplierCategoryName"
          @click="handlePurchaseAgent(item)"
        ></sn-cell-item>
        <sn-input
          v-model="item.quantity"
          labelWidth="60px"
          type="number"
          label="预采量"
          :unit="item.quantityUnit"
        />
        <!-- <van-cell title="采购员" is-link value="内容" /> -->
        <sn-select
          v-model="item.personIds"
          remoteApi="user/queryUserList"
          :remoteParams="{
            status: 1,
            roleName: '采购员'
          }"
          selectPlaceholder="搜索采购员"
          placeholder="请选择采购员"
          label="采购员"
          isSearch
          multiple
          @changeList="changeList($event, item)"
        />

        <sn-input
          v-model="item.price"
          class="sug-price"
          labelWidth="60px"
          type="number"
          label="建议价"
          :unit="'元/' + item.quantityUnit"
        />
      </div>
      <div class="add-supplier-box" @click="handleAddSupplier(item, index)">
        <i class="iconfont icon-xinzeng"></i>
        <span class="text">增加供应商</span>
      </div>
    </sn-card>
  </sn-page>
  <sn-button
    v-if="!loading && !showCalendar"
    round
    block
    bottomFixed
    slotBottomBtn
  >
    <template v-slot:slotBottomBtn>
      <!-- @click="onSubmitPlan" -->
      <div class="bottom-row">
        <sn-button type="gray" @click="updatePurchasePlan">保存</sn-button>
        <sn-button @click="onSubmitPlan">保存并确认</sn-button>
      </div>
    </template>
  </sn-button>
</template>

<script lang="ts" setup>
import router from '@/router';
import {
  $msgSuccess,
  $popup,
  getStorage,
  getStringIds,
  getUrlParams,
  removeItem
} from '@/utils/common';
import { ISelect } from '@/utils/common.type';
import { formatDateToDot } from '@/utils/date';
import { $post } from '@/utils/request';
import { ref } from 'vue';
import { IPlanDetail } from './purchase.type';
import SuppliersSelect from './suppliers-select.vue';

const loading = ref(false);

const showCalendar = ref(false);
const dataVo = ref<any>({});
const userInfo = getStorage('userInfo');

getPurchasePlanDetail();
async function getPurchasePlanDetail() {
  const params = getUrlParams();
  loading.value = true;
  try {
    const res = await $post('purchasePlan/detail', { id: params.id });
    res.createTimeDot = formatDateToDot(res.createTime);
    res.arrivalTimeDot = formatDateToDot(res.arrivalTime);
    dataVo.value = res;
    loading.value = false;
  } catch (err) {
    loading.value = false;
    console.log(err);
  }
}
function detailDemoveItem(item: IPlanDetail) {
  removeItem(dataVo.value.details, item, 'id', 1);
}

function handleAddSupplier(item: IPlanDetail, index: number | string) {
  // 构造新的明细项
  const newDetailItem: IPlanDetail = {
    orgId: userInfo.orgId,
    orgName: userInfo.orgName,
    // material: item.materials, // 注意：你原代码中是 item.materials，接口中定义为 material，可根据实际调整
    materialName: item.materialName,
    materialId: item.materialId,
    materialSpec: item.materialSpec,
    weightUnit: item.weightUnit,
    quantityUnit: item.quantityUnit,
    supplier: item.supplier,
    supplierId: item.supplierId,
    supplierName: item.supplierName,
    supplierCategoryId: item.supplierCategoryId,
    supplierCategoryName: item.supplierCategoryName,
    // supplierCategory: item.supplierCategorys, // 注意：你原代码中是 item.supplierCategorys，接口中定义为 supplierCategory
    quantity: item.quantity,
    weight: item.weight,
    price: item.price,
    priceType: item.priceType,
    isFixed: item.isFixed,
    priceTotal: item.priceTotal,
    personIds: item.personIds,
    personNames: item.personNames,
    material: undefined,
    supplierCategory: undefined
  };

  dataVo.value.details.splice(Number(index) + 1, 0, newDetailItem);
}

function editMaterialRelName(row: object) {
  console.log(row);
}

async function updatePurchasePlan() {
  try {
    await $post('purchasePlan/update', dataVo.value);
    $msgSuccess('保存成功 ！');
    router.go(-1);
  } catch (err) {
    console.log(err);
  }
}

async function onSubmitPlan() {
  try {
    await $post('purchasePlan/audit', dataVo.value);
    $msgSuccess('确认成功 ！');
    router.go(-1);
  } catch (err) {
    console.log(err);
  }
}

function changeList(e: ISelect, item: IPlanDetail) {
  item.personNames = getStringIds(e, 'name');
}
// 用于隐藏底部按钮
function handleCalendarOpen() {
  showCalendar.value = true;
}
// 增加供应商
function handlePurchaseAgent(item: IPlanDetail) {
  // 处理采购员点击事件
  $popup(SuppliersSelect, {
    isBtn: false,
    closeable: false,
    bodyContent: '',
    position: 'right',
    height: '100%',
    dataVo: {
      modelValue: item.supplierId || item.supplierCategoryId
    },
    onConfirm: (data: IPlanDetail) => {
      console.log(data);
      item.supplierId = data.supplierId;
      item.supplierName = data.supplierName;
      item.supplierCategoryId = data.supplierCategoryId;
      item.supplierCategoryName = data.supplierCategoryName;
    }
  });
}
</script>

<style lang="scss" scoped>
.section-title {
  display: flex;
  padding: 15px 10px 0 10px;
  .title-line {
    width: 4px;
    height: 15px;
    background-color: #505050; /* 深灰色竖线，还原设计 */
    border-radius: 2px;
    margin-right: 8px;
  }
  .title-text {
    font-size: 15px;
    font-weight: 600;
    color: #505050;
    line-height: 20px;
  }
}
.update-purchase-plan {
  .card-form {
    padding: 10px;
    background: #f8f8f8;
    border-radius: 8px 8px 8px 8px;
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
}
.add-supplier-box {
  display: inline-flex;
  align-items: center;
  padding: 10px 12px 3px 0;
  cursor: pointer;
}
.add-supplier-box .text {
  font-size: 16px;
  color: #00a054;
}
.icon-xinzeng {
  font-size: 20px;
  margin-right: 5px;
  color: #00a054;
  margin-top: -2px;
}
.icon-shanchu {
  text-align: right;
  color: #999;
  font-size: 22px;
  right: 0px !important;
}
.spec {
  font-size: 12px;
  color: #a3a3a3;
}
</style>
