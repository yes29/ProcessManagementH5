<template>
  <div class="suppliers-select">
    <sn-nav
      title="选择供应商"
      :leftMethod="onClickBack"
      materialSearch="detail"
      @clickSearchRow="onClickSearchRow"
      :searchParams="sidebarParams"
    />
    <sn-select-list
      v-model="checked"
      sidebarApi="proSupplierCategory/treeCategory"
      :sidebarParams="{ orgId: userInfo.orgId }"
      :listParams="{ orgId: userInfo.orgId }"
      searchKey="categoryId"
      listApi="supplier/page"
      @onSumbit="onConfirm"
      radio
      listBtnText="确定"
      submitClose
      :listBeforeList="beforeList"
    >
      <template v-slot:subtitle="scope">
        <!-- <span>{{ scope.row.name }}</span> -->
      </template>
    </sn-select-list>
  </div>
</template>

<script lang="ts" setup>
// import { indexStore } from '@/store';
import { getStorage } from '@/utils/common';
import { inject, ref } from 'vue';
// const store = indexStore();
const props = defineProps({
  dataVo: {
    type: Object,
    default: () => {
      return {};
    }
  }
});

const userInfo = getStorage('userInfo');

const onConfirm = inject('onConfirm');
const checked = ref<string[]>([]);
const sidebarParams = ref({
  orgId: userInfo.orgId
});
function onClickSearchRow(value: any) {}

function onClickBack() {
  //退出地块选择的时候清空地块的数据存储
  // store.setAreaPageList([]);
}
function beforeList(list: any) {
  return list;
}
</script>

<style lang="scss">
.suppliers-select {
  background: #f4f5f6;
  height: 100%;
}
</style>
