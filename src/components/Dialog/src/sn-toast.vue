<template>
  <div class="sn-toast">
    <!-- 弹窗提醒 -->
    <van-dialog
      v-model:show="showToast"
      :title="props.title"
      :show-cancel-button="false"
      :show-confirm-button="false"
    >
      <div class="content">
        {{ props.content }}
      </div>
      <div class="subContent" v-show="props.subContent">
        {{ props.subContent }}
      </div>
      <slot></slot>
      <div class="btn-row" v-if="props.type == 'hint'">
        <sn-button class="hint-btn" @click="onCancel">知道了</sn-button>
      </div>
      <div class="btn-row" v-else>
        <sn-button @click="onCancel" plain type="default">{{
          props.cancelButtonText
        }}</sn-button>
        <sn-button @click="onConfirm">{{ props.confirmButtonText }}</sn-button>
      </div>
    </van-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'confirm' //弹窗类型：confirm确认弹窗  hint提示弹窗
  },
  confirmButtonText: {
    type: String,
    default: '确认'
  },
  cancelButtonText: {
    type: String,
    default: '取消'
  },
  showToast: Boolean,
  content: String,
  subContent: String
});
const showToast = ref(true);
const emit = defineEmits(['confirm', 'cancel']);
function onConfirm() {
  showToast.value = false;
  emit('confirm');
}
function onCancel() {
  showToast.value = false;
  emit('cancel');
}
</script>

<style lang="scss">
.sn-toast {
  .van-dialog__content {
    font-size: 14px;
    padding: 28px 24px 24px;
    .content {
      font-weight: 500;
      font-size: 16px;
      color: #1a1a1a;
    }
    .subContent {
      color: #83858c;
      margin-top: 10px;
    }
  }
  .van-dialog {
    border-radius: 6px !important;
  }
  .btn-row {
    margin-top: 30px;
    display: flex;
    .sn-button {
      height: 40px;
      width: calc(50% - 5px);
      &:nth-of-type(1) {
        margin-right: 10px;
      }
      .van-button {
        height: 100%;
        width: 100%;
      }
      .van-button__content {
        text-align: center;
        font-size: 16px;
      }
      .van-button--primary {
        background: #00ac67 !important;
        border-color: #00a054;
      }
    }
    .hint-btn {
      width: 100%;
      margin-right: 0px !important;
    }
  }
}
</style>
