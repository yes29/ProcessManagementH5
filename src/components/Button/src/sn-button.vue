<template>
  <div class="sn-button" :class="{ fw_500: props.fw_500 }">
    <div class="select-footer" v-if="props.bottomFixed">
      <!-- :class="{ h54: !slotBottomBtn && !btnText }" -->
      <slot v-if="slotBottomBtn" name="slotBottomBtn"></slot>
      <van-button
        class="fill"
        :class="props.grayType ? 'grayType' : ''"
        v-else-if="props.btnText"
        :plain="props.plain"
        :type="props.plain ? 'default' : 'success'"
        :disabled="props.disabled || (props.loading && store.showBtnLoading)"
        :loading="props.loading && store.showBtnLoading"
        :loading-text="props.loadingText"
        @click="handleClick"
        block
        size="large"
      >
        {{ props.btnText }}
      </van-button>
      <div class="both" v-else>
        <slot v-if="showRemark" name="remark"></slot>
        <span v-else
          >已选：<span class="change-both-num">{{ props.sum }}</span>
          {{ props.listSumRemark }}
          <slot name="otherRemark"></slot>
        </span>
        <sn-button
          type="success"
          :class="props.grayType ? 'grayType' : ''"
          @click="handleClick"
        >
          {{ props.listBtnText }}
        </sn-button>
      </div>
    </div>
    <van-button
      v-else
      :plain="props.plain"
      :block="props.block"
      :round="props.round"
      :size="props.size"
      :type="props.type"
      :disabled="props.disabled || (props.loading && store.showBtnLoading)"
      :loading="props.loading && store.showBtnLoading"
      :loading-text="props.loadingText"
      @click="handleClick"
      :class="props.grayType ? 'grayType' : ''"
      ><slot></slot
    ></van-button>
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
  showRemark: Boolean,
  loadingText: {
    type: String,
    default: '请求中'
  },
  size: String as any,
  btnText: String, //固定底部 按钮文字内容
  listBtnText: String, //固定底部 按钮文字内容
  slotBottomBtn: Boolean, //底部按钮插槽
  listSumRemark: {
    type: String,
    default: '条数据'
  },
  fw_500: Boolean, //按钮文字加粗
  sum: {
    type: Number,
    default: 0
  },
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
  },
  block: {
    //转换块元素
    type: Boolean,
    default: false
  },
  grayType: Boolean //灰色背景
});
const emit = defineEmits(['click']);
function handleClick() {
  emit('click');
}
</script>
<style lang="scss">
.sn-button {
  position: relative;
  .bottom-row {
    display: flex;
    width: 100%;
    .van-button {
      height: 100%;
      width: 100%;
    }
    .sn-button:nth-of-type(1) {
      flex: 1.5;
      margin-right: 12px;
    }
    .sn-button:nth-of-type(2) {
      flex: 2;
    }
  }
  .bottom-row2 {
    display: flex;
    width: 100%;
    .van-button {
      height: 100%;
      width: 100%;
    }
    .sn-button:nth-of-type(1) {
      flex: 1.5;
      margin-right: 12px;
    }
    .sn-button:nth-of-type(2) {
      flex: 2;
      margin-right: 12px;
    }
    .sn-button:nth-of-type(3) {
      flex: 2;
    }
  }
  .van-button {
    padding: 12px 18px 10px 18px;
    height: 28px;
    &.grayType {
      color: #1a1a1a;
      background: #f4f5f6;
      border-color: #f4f5f6;
    }
  }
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
    .fill {
      padding: 20px 0;
      height: auto;
      font-size: 16px;
      font-weight: 500;
    }
    .fill.van-button--default {
      color: #1a1a1a;
    }
    .both {
      display: flex;
      width: 100%;
      justify-content: space-between;
      align-items: center;
      .van-button {
        height: 40px;
        width: 104px;
      }
    }
    // 底部一行几个按钮的公用样式 sn-row标签class：btn-row
    .btn-row {
      width: 100%;
      font-weight: 500;
      .van-button {
        height: auto;
        width: 100%;
        font-size: 16px;
      }
      .btn-column {
        display: flex;
        align-items: center;
        flex-direction: column;
        font-size: 12px;
        i {
          font-size: 18px;
        }
      }
      .btn-column:active {
        border-radius: 30px;
        background: #f9f9f9;
      }
    }
  }
  .van-button--primary {
    background: #00ac67;
  }
  .van-button--plain.van-button--primary {
    background: none;
    color: #019a72;
    border: 1px solid #019a72;
  }
  .van-button--default {
    color: #777;
  }
  .h54 {
    height: 54px;
  }
  .van-button--gray {
    color: #2d2d2d;
    border-radius: 8px 8px 8px 8px;
    background: #fff;
    border: 1px solid #a3a3a3;
  }

  .van-button--danger {
    background: #feecea;
    color: #e22629;
    font-weight: 500;
    border: none;
  }
  .van-button--ffeg {
    background: #326ffe;
    color: #fff;
    font-weight: 500;
  }
}
.sn-button.fw_500 .van-button__text {
  font-weight: 500;
}
</style>
