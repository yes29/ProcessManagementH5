<template>
  <van-popup
    v-model:show="showPopup"
    :class="['vasn-popup']"
    @close="handleClose"
    :round="false"
    :position="props.position"
    :style="{
      height: props.height || clientHeight + 'px',
      width: props.popupWidth,
      marginBottom: isMarginBottom ? keyboardHeight + 10 + 'px' : ''
    }"
  >
    <div
      class="sn-popup"
      :class="'van-popup--' + props.position"
      :style="{
        height: '100%',
        width: props.width,
        ...props.customStyle
      }"
    >
      <div class="title" v-if="props.title">
        {{ props.title }}
        <img
          v-if="!props.closeable"
          class="close-icon"
          :src="closeIcon"
          width="28"
          height="28"
          @click="handleClose"
        />
        <span style="width: 28px"></span>
      </div>
      <sn-nav :title="props.navTitle" v-if="props.navTitle"></sn-nav>
      <config-provider :theme-vars="themeVars">
        <component
          :is="props.body"
          v-if="props.body"
          :class="props.bodyContent"
          ref="bodyRef"
          :dataVo="props.dataVo"
          :title="props.title"
          :config="props.config"
          :onConfirm="props.onConfirm"
          :editType="props.editType"
        >
        </component>

        <div class="popup-btn-group" v-if="props.isBtn">
          <!-- 自定义其他按钮 -->
          <sn-button
            v-if="props.otherText"
            class="popup-btn"
            @click="handleOther"
          >
            {{ props.otherText }}
          </sn-button>

          <!-- 取消按钮 -->
          <sn-button
            v-if="props.showCancel"
            class="popup-btn"
            @click="handleClose"
          >
            {{ props.cancelText || '取消' }}
          </sn-button>

          <!-- 确定按钮 -->
          <sn-button
            v-if="props.showConfirm"
            class="popup-btn"
            type="primary"
            @click="handleSubmit"
            :loading="loading"
          >
            {{ props.confirmText || '确定' }}
          </sn-button>
        </div>
      </config-provider>
    </div>
  </van-popup>
</template>

<script lang="ts" setup>
import closeIcon from '@/assets/img/close.png';
import router from '@/router';
import { getStorage, lastStep, themeVars } from '@/utils/common';
import { $post } from '@/utils/request';
import { ConfigProvider, PopupPosition } from 'vant';
import { onMounted, PropType, provide, ref } from 'vue';

const props = defineProps({
  body: String,
  tid: String,
  title: String,
  navTitle: String,
  submitApi: String,
  successMsg: String,
  isRefresh: Boolean,
  customStyle: Object,
  height: {
    type: String,
    default: '7.8rem'
  },
  popupWidth: { type: String, default: '100%' },
  width: { type: String, default: '100%' },
  editType: { type: String, default: 'edit' },
  isBtn: { type: Boolean, default: true },
  closeable: { type: Boolean, default: false },
  isRefreshTable: { type: Boolean, default: true },
  bodyContent: { type: String, default: ' body-content' },
  position: { type: String as PropType<PopupPosition>, default: 'bottom' },
  dataVo: { type: Object, default: () => ({}) },
  globalClose: { type: Boolean, default: true },
  config: { type: Object, default: () => ({}) },
  closePopup: Function,
  onClickRow: Function,

  // 确定按钮
  confirmText: String,
  btnSubmit: Function,
  onSuccess: Function,
  onConfirm: Function,
  showConfirm: { type: Boolean, default: true },

  // 取消按钮
  showCancel: { type: Boolean, default: false },
  cancelText: String,
  cancelPop: Function,

  // 自定义其他按钮
  otherText: String,
  onOther: Function
});

const showPopup = ref(true);
const loading = ref(false);
const bodyRef = ref({ mainForm: {} });
const clientHeight = ref(
  document.documentElement.clientHeight || document.body.clientHeight
);
const keyboardHeight = Number(getStorage('keyboardHeight') || '0');
const isMarginBottom = ref(false);

provide('closePopup', handleClose);
if (props.onClickRow) {
  provide('onClickRow', props.onClickRow);
}
if (props.onConfirm) {
  provide('onConfirm', props.onConfirm);
}

onMounted(() => {
  setTimeout(() => {
    clientHeight.value =
      document.documentElement.clientHeight || document.body.clientHeight;
  }, 400);
});

function keyboarDinterspace(top: number) {
  if (clientHeight.value - keyboardHeight < top) {
    isMarginBottom.value = true;
  }
}
provide('keyboarDinterspace', keyboarDinterspace);

// 关闭弹窗（取消）
function handleClose() {
  showPopup.value = false;
  if (props.cancelPop) props.cancelPop();
  const ele = document.getElementById(props.tid || '');
  if (ele?.remove) ele.remove();
}

// 提交（确定）
async function handleSubmit() {
  try {
    loading.value = true;
    const mainForm = bodyRef.value.mainForm;
    const self = { handleClose };

    if (props.btnSubmit) {
      props.btnSubmit(mainForm, self);
    }

    if (props.submitApi) {
      const res = await $post(props.submitApi, mainForm);
      handleClose();
      if (props.onSuccess) {
        props.onSuccess(res);
      } else if (props.isRefresh) {
        router.go(0);
      } else {
        lastStep(props.successMsg, props.isRefreshTable);
      }
    }
  } catch (err) {
    console.log(err);
  } finally {
    loading.value = false;
  }
}

function handleOther() {
  if (props.onOther) {
    const self = { handleClose };
    props.onOther(self);
  }
}
</script>

<style lang="scss">
.sn-popup {
  border-radius: 8px 8px 0px 0px;
  position: absolute;
  width: 100%;
  bottom: 0;
  background: #fff;
  overflow: hidden;

  .body-content {
    display: block;
    margin: 0 20px;
    position: relative;
  }

  .popup-btn-group {
    display: flex;
    gap: 12px;
    padding: 0 20px 20px;

    &:has(.popup-btn + .popup-btn) .popup-btn {
      flex: 1;
    }
    &:not(:has(.popup-btn + .popup-btn)) .popup-btn {
      width: 100%;
    }
  }

  .popup-btn .van-button {
    width: 100%;
    padding: 14px;
    height: 50px;
    background: #07b589;
    border-radius: 8px;
    font-weight: 500;
    font-size: 16px;
    color: #ffffff;
    line-height: 23px;
  }

  .popup-btn:first-child .van-button {
    background: #ffffff;
    color: #333333;
    border: 1px solid #e5e5e5;
  }
}

.sn-popup > .title {
  font-weight: 500;
  font-size: 18px;
  color: #2d2d2d;
  line-height: 26px;
  padding: 12px 0 20px 0;
  text-align: center;

  img {
    position: absolute;
    right: 10px;
  }
}

.vasn-popup {
  overflow: hidden;
  background-color: rgba(200, 200, 200, 0.1) !important;
  background-color: #666;
  filter: Alpha(opacity=50);
  width: 100%;
}

.van-overlay {
  background: rgba(0, 0, 0, 0.5);
}
</style>
