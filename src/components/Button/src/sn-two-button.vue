<template>
  <div class="sn-button" :class="{ fw_500: props.fw_500 }">
    <div class="select-footer" v-if="props.bottomFixed">
      <!-- :class="{ h54: !slotBottomBtn && !btnText }" -->
      <slot v-if="slotBottomBtn" name="slotBottomBtn"></slot>
      <sn-row v-else-if="props.btnText" :gutter="12">
        <sn-col :span="10">
          <van-button
            class="fill"
            :plain="props.plain"
            :disabled="
              props.disabled || (props.loading && store.showBtnLoading)
            "
            :loading="props.loading && store.showBtnLoading"
            :loading-text="props.loadingText"
            @click="handleClick"
            block
            size="large"
          >
            保存
          </van-button>
        </sn-col>
        <sn-col :span="14"
          ><van-button
            class="fill"
            :plain="props.plain"
            :type="props.type"
            :disabled="
              props.disabled || (props.loading && store.showBtnLoading)
            "
            :loading="props.loading && store.showBtnLoading"
            :loading-text="props.loadingText"
            @click="handleClick"
            block
            size="large"
          >
            {{ props.btnText }}
          </van-button></sn-col
        >
      </sn-row>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ButtonType } from 'vant/lib/button/types';
import { PropType } from 'vue';
import { buttonStore } from './button-store';
const store = buttonStore();
const props = defineProps({
  type: {
    type: String as PropType<ButtonType>,
    default: 'primary'
  },
  loading: Boolean,
  loadingText: {
    type: String,
    default: '请求中...'
  },
  size: String as any,
  btnText: String, //固定底部 按钮文字内容
  slotBottomBtn: Boolean, //底部按钮插槽

  fw_500: Boolean, //按钮文字加粗

  disabled: {
    type: Boolean,
    default: false
  },
  bottomFixed: {
    type: Boolean,
    default: false
  },
  plain: {
    //朴素按钮
    type: Boolean,
    default: false
  },
  round: {
    //圆形按钮
    type: Boolean,
    default: false
  }
});
const emit = defineEmits(['click']);
function handleClick() {
  emit('click');
}
</script>
<style lang="scss">
.sn-button {
  position: relative;
  .select-footer {
    position: fixed;
    bottom: 0;
    left: 0;
    height: 70px;
    border-radius: 4px 4px 0px 0px;
    width: 100%;
    background: #fff;
    display: flex;
    justify-content: space-between;
    // align-items: center;
    padding: 10px 12px 15px;
    color: #777777;
    box-shadow: 0px -1px 6px 1px rgba(198, 203, 213, 0.24);
    .sn-row {
      width: 100%;
    }
    .fill {
      width: 100%;
      padding: 15px 0;
      height: auto;
      font-size: 16px;
      font-weight: 500;
    }
  }
}
</style>
