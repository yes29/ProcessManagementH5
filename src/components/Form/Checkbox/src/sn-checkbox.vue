<template>
  <van-row class="sn-checkbox" :gutter="props.gutter" :wrap="props.wrap">
    <van-checkbox-group
      class="checkbox-card"
      v-model="checked"
      @change="onChange"
    >
      <template v-for="(item, index) in props.checkboxList" :key="index">
        <van-checkbox
          :class="item.disabled ? 'disabled-row' : ''"
          :name="item.key"
          :disabled="item.disabled"
        >
          {{ item.label }}
          <van-icon class="check-icon" name="success" v-if="!item.disabled" />
          <slot :name="item.key" :row="item"></slot> </van-checkbox
      ></template>
    </van-checkbox-group>
    <slot></slot>
  </van-row>
</template>
<script lang="ts" setup>
import { ref, watch } from 'vue';

const props = defineProps({
  modelValue: Object,
  gutter: [String, Number],
  type: {
    type: String,
    default: ''
  },
  wrap: {
    type: Boolean,
    default: true
  },
  checkboxList: {
    type: Object,
    default: () => {
      return [
        { label: '复选框1', value: '123123123' },
        { label: '复选框2', value: '3333' }
      ];
    }
  }
});
const emit = defineEmits(['update:modelValue', 'change']);
const checked: any = ref(props.modelValue);
// watch区
watch(
  () => props.modelValue,
  async (val: any) => {
    checked.value = val;
  }
);
function onChange(checked: object) {
  console.log('chan', checked);
  emit('update:modelValue', checked);
  emit('change', checked);
}
</script>
<style lang="scss">
.sn-checkbox {
  // 卡片选择样式修改
  .checkbox-card {
    width: 100%;
    .van-checkbox {
      background: #f6f7f8;
      margin-bottom: 8px;
      border-radius: 4px;
      min-height: 44px;
      padding: 10px 0;
      width: 100%;
      position: relative;
      &.disabled-row {
        background: #ebedef;
        .van-checkbox__label,
        .c043 {
          color: #969a9d !important;
        }
      }
      &:nth-last-child(1) {
        margin-bottom: 0px;
      }
      .van-checkbox__icon.van-checkbox__icon--round {
        display: none;
      }
      //角标
      .check-icon {
        position: absolute;
        top: -20px;
        right: -20px;
        background: #e1e4e6;
        color: #fff;
        width: 40px;
        height: 40px;
        border-radius: 36px;
        line-height: 56px;
        padding-left: 4px;
      }
    }
    // 选中的样式
    div[aria-checked='true'] {
      background: rgba(243, 250, 239, 0.6);
      border: 1px solid #00ac67;
      .van-checkbox__label {
        color: #00a054;
        font-weight: 500;
        font-size: 16px;
      }
      .check-icon {
        background: #00ac67;
      }
    }
    // 未选中样式
    div[aria-checked='false'] {
      background: #f8f9fa;
      border: 1px solid #f3f3f3;
      .van-checkbox__label {
        color: #63696f;
        font-weight: 500;
        font-size: 16px;
        .date {
          color: #83858c;
        }
      }
      .check-icon {
        background: #e1e4e6;
      }
    }
  }
}
</style>
