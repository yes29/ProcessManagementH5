<template>
  <div class="sn-action-sheet">
    <sn-cell
      class="cell"
      v-if="props.title"
      :title="props.title"
      @click="showSheet = true"
    >
      <template #right-icon>
        <div class="ta_r">{{ temName }}</div>
        <van-icon name="arrow" />
      </template>
    </sn-cell>
    <div class="select" v-if="props.type == 'input'" @click="onClick">
      <div class="content">
        <span class="temName" v-if="temName">{{ temName }}</span>
        <span class="placehold" v-else>{{ props.placeholder }}</span>
        <i
          class="iconfont icon-gengduo1"
          :class="showSheet ? 'rotate' : ''"
        ></i>
      </div>
    </div>
    <div v-if="props.type == 'slot'" @click="onClick">
      <slot></slot>
    </div>
    <van-action-sheet
      v-model:show="showSheet"
      z-index="101"
      :title="props.sheetTitle"
      :cancel-text="props.cancelText"
      :actions="temActions"
      @cancel="onCancel"
      @select="onSelect"
      :teleport="route.path == '/farming-admin' ? '#app' : ''"
      @close="onClose"
    />
  </div>
</template>
<script lang="ts" setup>
import { hideTab, showTab } from '@/utils/common';
import { ISelect } from '@/utils/common.type';
import { ActionSheetAction } from 'vant/lib/action-sheet';
import { PropType, ref, toRaw } from 'vue';
import { useRoute } from 'vue-router';
const props = defineProps({
  modelValue: [String, Number],
  type: String,
  sheetTitle: String,
  title: String,
  placeholder: String,
  disabled: {
    type: Boolean,
    default: false
  },
  hasColor: {
    type: Boolean,
    default: true
  },
  cancelText: {
    type: String,
    default: '取消'
  },
  showSheet: {
    type: Boolean,
    default: false
  },
  actions: {
    type: Array as PropType<ActionSheetAction[]>,
    default: () => {
      return [];
    }
  },
  onSelect: Function,
  onCancel: Function
});
const route = useRoute();
const showSheet = ref(props.showSheet);
const temName = ref('') as any;
const temActions = ref(toRaw(props.actions));
// console.log('temActions', temActions.value);
const emit = defineEmits(['update:modelValue', 'onSelect', 'onCancel']);
// 获取模板name
getTemName();
// 获取显示值
function getTemName() {
  props.actions.forEach((item: any, index: number) => {
    if (item.value === props.modelValue) {
      setActionsColor(index);
      return (temName.value = item.name);
    }
  });
  setActionsColor(100);
}

// eslint-disable-next-line vue/no-dupe-keys
function onCancel() {
  if (props.onCancel) {
    props.onCancel();
  }
  emit('onCancel', {});
}
function onClose() {
  if (route.path == '/farming-admin') {
    showTab();
  }
}
// 下拉选择回调
// eslint-disable-next-line vue/no-dupe-keys
function onSelect(item: ISelect, index: number) {
  showSheet.value = false;
  temName.value = item.name;
  setActionsColor(index);
  if (props.onSelect) {
    props.onSelect(item);
  }
  emit('update:modelValue', item.value || item.id);
  emit('onSelect', item);
}
function setActionsColor(index: number) {
  for (const k of temActions.value) {
    k.color = '';
  }
  if (index == 100) return;
  if (props.hasColor) temActions.value[index].color = '#00AC67';
}
function onClick() {
  if (props.disabled) return;
  showSheet.value = true;
  if (route.path == '/farming-admin') {
    hideTab();
  }
}
// 公用数据、方法抛出p
defineExpose({ showSheet });
</script>
<style lang="scss">
.sn-action-sheet {
  font-size: 15px;
  border-radius: 4px;
  .van-action-sheet__content {
    padding-top: 10px;
  }
  .cell {
    margin: 0 10px !important;
    width: 355px;
    background: #fff;
  }
  .van-icon-arrow {
    margin-left: 10px;
    font-size: 12px;
    height: 54px;
    line-height: 54px;
    color: #2c2c2c;
    font-weight: bold;
  }
  .select {
    height: 48px;
    background: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
    .content {
      background: #f6f7f8;
      border-radius: 4px;
      width: 351px;
      height: 36px;
      padding: 7px 12px;
      color: #83858c;
      font-size: 14px;
      position: relative;
      .temName {
        color: #1a1a1a;
      }
      i {
        display: inline-block;
        transform: scale(0.5) rotate(90deg);
        position: absolute;
        right: 10px;
        &.rotate {
          transform: scale(0.5) rotate(270deg);
        }
      }
    }
  }
  .van-action-sheet__item {
    color: #1a1a1a;
    font-weight: 500;
  }
}
// .van-action-sheet__subname {
//   display: inline-block;
//   padding-left: 10px;
// }
</style>
