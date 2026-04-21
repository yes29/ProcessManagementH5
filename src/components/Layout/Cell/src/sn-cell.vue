<template>
  <van-cell
    class="sn-cell"
    :class="{
      isLink: props.isLink,
      isAdd: props.isAdd,
      unfilled:
        props.value == '请选择' ||
        props.value == '请输入' ||
        props.value == '添加' ||
        props.value == '填写' ||
        props.value == '添加（选填）' ||
        props.value == '请输入（选填）'
    }"
    :title="props.title"
    :value="props.value"
  >
    <template #label v-if="props.isLabel">
      <slot name="label"></slot>
    </template>
    <template #title v-if="props.isTitle">
      <slot name="title"></slot>
    </template>
    <template #value v-if="props.isValue">
      <slot name="value"></slot>
    </template>
    <template #right-icon>
      <slot name="right-icon"></slot>
      <i v-if="props.isLink" class="iconfont icon-biaodansanjiao c9A9"></i>
      <i v-if="props.isAdd" class="iconfont icon-jia c9A9"></i>
      <i v-if="props.edit" class="iconfont icon-bianji c9A9"></i>
    </template>
  </van-cell>
</template>
<script lang="ts" setup>
const props = defineProps({
  span: [String, Number],
  offset: [String, Number],
  tag: String,
  title: String,
  value: String,
  isLink: Boolean, //右箭头
  isAdd: Boolean, //加号
  edit: Boolean, //编辑
  isLabel: Boolean, //label样式导致的不良影响
  isTitle: Boolean,
  isValue: Boolean
});
</script>

<style lang="scss">
.isLink:active {
  background: #f2f3f5;
}
.isAdd:active {
  background: #f2f3f5;
}
.sn-cell {
  border-radius: 4px;
  padding: 0 12px;
  height: 48px;
  display: flex;
  align-items: center;
  .van-cell__title {
    color: #1a1a1a;
    font-weight: 500;
    font-size: 16px;
  }
  .van-cell__title span {
    font-size: 16px;
  }
  .van-cell__value {
    color: #1a1a1a;
    font-size: 16px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  i {
    margin-left: 6px;
    font-size: 16px;
    color: #2c2c2c;
  }
}
.unfilled .van-cell__value {
  color: #969a9d !important;
  font-weight: 500 !important;
}
</style>
