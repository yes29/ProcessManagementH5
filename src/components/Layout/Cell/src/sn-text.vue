<template>
  <div
    :class="{ 'sn-text': true, text_level: type == 'level', pt14: props.sign }"
  >
    <sn-row class="text-title" v-if="props.title">
      <sn-col :span="titleSpan" class="text" :class="[titleClass]"
        >{{ props.title }}<slot name="titleSlot"></slot
      ></sn-col>
      <sn-col class="ta_r fs16 c1C9" :span="24 - titleSpan"
        >{{ props.status }} <slot name="statusSlot"></slot
      ></sn-col>
    </sn-row>
    <sn-row
      v-if="props.subLeftText"
      class="sub"
      :class="type == 'level' ? 'sub_level' : ''"
    >
      <sn-col :span="props.subLeftSpan" class="ta_l">{{
        props.subLeftText
      }}</sn-col>
      <sn-col :span="props.subRightSpan" class="ta_r">{{
        props.subRightText
      }}</sn-col>
    </sn-row>
    <slot></slot>
    <span v-if="props.sign" class="sign">{{ props.sign }}</span>
  </div>
</template>
<script lang="ts" setup>
const props = defineProps({
  title: String,
  status: String,
  type: String, //当type==level的时候整体加浅绿背景，描述加绿色背景 展示层级关系
  titleSpan: {
    type: Number,
    default: 16
  },
  subRightText: String,
  subLeftText: String,
  subRightSpan: {
    type: Number,
    default: 12
  },
  subLeftSpan: {
    type: Number,
    default: 12
  },
  titleClass: {
    type: String,
    default: ''
  },
  sign: String
});
</script>
<style lang="scss">
.sn-text {
  .text-title {
    font-size: 16px;
    min-height: 22px;
    line-height: 22px;
    font-weight: 500;
    > .text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
  .sub {
    line-height: 26px;
    font-size: 13px;
    color: #63696f;
  }
  .info {
    color: #63696f;
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    margin-top: 6px;
  }
}
.sn-text.pt14 {
  padding-top: 14px !important;
}
// 层级展示
.text_level.sn-text {
  background: #f8f9fa;
  border: 1px solid #f3f3f3;
  border-radius: 4px;
  padding: 12px 10px;
  width: 100%;
  position: relative;
  .sub_level {
    padding: 5px 12px;
    background: #e4f5ee;
    border-radius: 3px;
    color: #1a1a1a;
    .name {
      display: inline-block;
      max-width: 170px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      vertical-align: bottom;
    }
  }
  .sign {
    position: absolute;
    top: -2px;
    right: -4px;
    background: rgba(0, 172, 103, 0.1);
    transform: scale(0.9);
    color: #00a054;
    font-weight: 500;
    font-size: 12px;
    padding: 3px 8px;
    border-radius: 0 4px 0 4px;
  }
}
</style>
