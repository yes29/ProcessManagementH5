<template>
  <sn-page class="drafts-list" title="草稿箱">
    <div
      class="list-item"
      v-for="(item, index) in store.draftsList"
      :key="index"
    >
      <div class="item-left">
        <span class="fs16 fw_500">{{ getTitle(item) }}</span>
        <span class="c636">{{ item.updateTime.slice(0, 16) }}</span>
      </div>
      <div class="item-right">
        <span class="edit status-tag green round" @click="onEdit(item)"
          >继续编辑</span
        >
        <span class="remove status-tag red round" @click="onRemove(item.id)">
          <i class="iconfont icon-dibushanchu"></i>
        </span>
      </div>
    </div>
    <div v-if="!store.draftsList.length" class="empty">
      <img src="@/assets/img/empty-data.png" width="100" height="100" />
      数据
    </div>
  </sn-page>
  <sn-toast
    v-if="showToast"
    @confirm="onConfirm"
    @cancel="showToast = false"
    content="确认删除吗？"
    subContent="删除草稿后会导致填写的数据丢失，请谨慎操作"
  ></sn-toast>
</template>

<script lang="ts" setup>
import { inject, ref } from 'vue';
import { navStore } from './nav-store';
const store = navStore();
const closePopup = inject('closePopup') as any;
const showToast = ref(false);
const removeId = ref('');
function onRemove(id: string) {
  removeId.value = id;
  showToast.value = true;
}
function onConfirm() {
  store.onRemove(removeId.value);
  showToast.value = false;
}
function getTitle(item: any) {
  if (item.flowParam?.master.identification == 'materialsAllocateOut') {
    return '调拨出库';
  }
  if (item.flowParam?.master.identification == 'materialLoss') {
    return '农资报损';
  }
  if (item.flowParam?.master.identification == 'materialOtherStockOut') {
    return '其他出库';
  }
}
function onEdit(item: any) {
  if (item.flowParam?.master.identification == 'materialsAllocateOut') {
    store.onEditAllocate(item);
    closePopup();
  }
  if (item.flowParam?.master.identification == 'materialLoss') {
    store.onEditLoss(item);
  }
  if (item.flowParam?.master.identification == 'materialOtherStockOut') {
    store.onEditOther(item);
  }
}
</script>
<style lang="scss">
.drafts-list {
  background: #f4f5f6;
  .list-item {
    background: #ffffff;
    height: 83px;
    margin: 12px 12px 0 12px;
    padding: 16px 12px;
    display: flex;
    border-radius: 4px;
    .item-left {
      flex: 1;
      display: flex;
      flex-flow: column;
      height: 100%;
      justify-content: space-between;
    }
    .item-right {
      flex: 1;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      font-weight: 500;
      font-size: 12px;
      .edit {
        margin-right: 10px;
      }
      .status-tag {
        padding: 4px 12px !important;
        border-radius: 14px;
      }
      .remove.status-tag {
        padding: 2px 15px !important;
      }
    }
  }
  .empty {
    display: flex;
    flex-flow: column;
    justify-content: center;
    align-items: center;
    padding-top: 180px;
    color: #a5a7ad;
    font-size: 12px;
  }
}
</style>
