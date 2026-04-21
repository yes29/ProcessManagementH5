<template>
  <van-sidebar v-model="store.sidebarActive">
    <van-sidebar-item
      v-for="(item, index) in store.sidebarData"
      :key="index"
      :title="item.name"
      @click="handleClickBar($event, item)"
      :badge="
        !item.name.includes('全部') &&
        store.badgeObj.get(item.id) &&
        !props.unCheck
          ? store.badgeObj.get(item.id)
          : ''
      "
    />
  </van-sidebar>
</template>

<script lang="ts" setup>
import { onMounted, toRaw } from 'vue';
import { selectStore } from './select-store';
import { selectListProps } from './select.type';
const props = defineProps({
  ...selectListProps
});

const store = selectStore(); // 状态管理
store.sidebarApi = props.sidebarApi || '';
store.searchKey = props.searchKey || '';
store.sidebarParams = toRaw(props.sidebarParams);
store.setSidebarBeforeList(props.sidebarBeforeList);
function handleClickBar(index: number, item: any) {
  store.sidebarActive = index;
  store.getListData('init', item.id);
}
onMounted(() => {
  store.getSidebarData('');
});
</script>

<style lang="scss">
.van-sidebar {
  width: 105px;
}
</style>
