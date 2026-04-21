<template>
  <div class="sn-card-form">
    <sn-cell
      :title="props.title"
      v-if="props.title"
      :value="props.data[props.statusName ? props.statusName : '']"
    >
      <template #right-icon v-if="props.statusSlot">
        <slot :row="props.data" :name="props.statusSlot"></slot>
      </template>
    </sn-cell>
    <div
      class="describe"
      :class="describeClass"
      v-if="!props.isEachDes"
      :style="{ background: describeBg }"
    >
      <sn-row
        class="row"
        :class="index % 2 ? 'single' : 'pair'"
        v-for="(item, index) in props.columns"
        :key="index"
      >
        <sn-col class="c7 label" :span="props.leftSpan || 6"
          >{{ item.label }}<span></span
        ></sn-col>
        <sn-col class="value" :span="props.rightSpan || 18">
          <span v-if="item.slotContent">
            <slot :row="props.data" :name="item.slotContent"></slot>
          </span>
          <span v-else>{{ getPropValue(props.data, item) }} </span>
        </sn-col>
      </sn-row>
      <slot> </slot>
    </div>
    <div
      v-else
      class="describe"
      :style="{ background: describeBg }"
      :key="index"
      v-for="(item, index) in props.describeList"
      :class="[describeClass]"
    >
      <slot :row="item"> </slot>
      <span class="sign" v-if="props.sign">{{
        item.sysMaterials?.categoryName
      }}</span>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { getPropValue } from '@/utils/common';
const props = defineProps({
  title: String,
  statusSlot: String,
  statusName: String,
  describeBg: String,
  leftSpan: Number,
  rightSpan: Number,
  describeClass: String,
  columns: Array as any,
  showEquation: Boolean,
  isEachDes: Boolean,
  describeList: Array as any,
  data: {
    type: Object,
    default: () => {
      return {};
    }
  },
  sign: Boolean
});
</script>
<style lang="scss">
.sn-card-form {
  background: #fff;
  margin: 10px;
  border-radius: 4px;
  padding-bottom: 0.1px;
  position: relative;
  .van-cell__title span {
    color: #1a1a1a;
    font-size: 16px;
    font-weight: 500;
  }
  .row {
    margin-bottom: 12px;
    .label {
      text-align: justify;
      padding-right: 20px;
      height: 18px;
      span {
        display: inline-block;
        padding-left: 100%;
      }
    }
  }
  .row:last-child {
    margin-bottom: 0;
  }
  .describe {
    margin: 15px 10px;
    border-radius: 4px;
    position: relative;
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
      display: inline-block;
      width: auto;
    }
  }
}
</style>
