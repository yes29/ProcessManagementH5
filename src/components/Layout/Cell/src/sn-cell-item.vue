<template>
  <div class="cell-item">
    <span class="label">{{ props.label }}</span>
    <div class="chip-list">
      <template v-if="!props.value">
        <span class="placeholder">请选择 {{ props.placeholder }}</span>
      </template>
      <template v-else>
        <div>{{ props.value }}</div>
      </template>
    </div>
    <van-icon name="arrow" class="arrow-icon" />
  </div>
</template>
<script lang="ts" setup>
import { PropType, watch } from 'vue';

const props = defineProps({
  value: [String, Number] as PropType<any>,
  label: String,
  placeholder: String
});
watch(
  () => props.value,
  newVal => {
    console.log(newVal);
  },
  { immediate: true, deep: true }
);
</script>

<style lang="scss" scoped>
.cell-item {
  display: flex;
  align-items: center;
  padding: 10px 2px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  .label {
    font-size: 15px;
    color: #505050;
    margin-right: 22px;
    white-space: nowrap;
  }
  .placeholder {
    font-size: 15px;
    color: #a3a3a3;
  }
  .chip-list {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
  }
  .arrow-icon {
    color: #999;
    margin-left: 8px;
  }
}
</style>
