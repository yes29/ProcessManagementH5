<template>
  <van-popup
    v-model:show="showKeyboard"
    position="bottom"
    teleport="#app"
    :style="{ height: '9.1rem' }"
  >
    <div class="number-keyboard sn-popup">
      <sn-input
        editType="view"
        v-model="temCount"
        :class="
          temCount && temCount.toString().length > 0 ? 'sn-input-exist' : ''
        "
        :placeholder="props.placeholder"
      ></sn-input>
      <van-number-keyboard
        :show="showKeyboard"
        theme="custom"
        extra-key="."
        close-button-text="完成"
        :hide-on-click-outside="false"
        @blur="onBlur"
        @input="onInput"
        @delete="onDelete"
      >
      </van-number-keyboard>
    </div>
  </van-popup>
</template>
<script lang="ts" setup>
import { ref, watch } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: String,
  showPopup: Boolean
});

const showKeyboard = ref(props.showPopup);
const temCount = ref(props.modelValue.toString());
const emit = defineEmits([
  'update:modelValue',
  'handleClose',
  'change',
  'blur'
]);

// watch区
watch(
  () => showKeyboard.value,
  async (val: boolean) => {
    if (!val) {
      emit('handleClose', false);
    }
  }
);
// 失去焦点事件
function onBlur() {
  showKeyboard.value = false;
  emit('update:modelValue', temCount.value);
  emit('handleClose', false);
  emit('change', Number(temCount.value));
  emit('blur', Number(temCount.value));
}
// 输入监听
function onInput(value: number | string) {
  // console.log(value, 'sjdhsg');
  // 移除首位 0
  // if (temCount.value.charAt(0) === '0') {
  //   temCount.value = temCount.value.slice(0, 0);
  // }
  // 当输入第一个为0时，后一位必须是.
  if (temCount.value.length === 1 && temCount.value == '0') {
    if (value !== '.') return;
  }

  // 检查是否已存在小数点
  if (value === '.') {
    const dotCount = temCount.value.indexOf('.');
    if (dotCount !== -1) {
      return;
    }
  }

  temCount.value += value.toString();
}
// 删除处理
function onDelete() {
  temCount.value = temCount.value.replace(/.$/, '');
}
</script>

<style lang="scss">
.number-keyboard {
  width: 100%;
  height: 100%;
  background: #f2f3f5 !important;
  .sn-input {
    padding: 30px 20px;
  }
  .sn-input-exist .van-field__body .van-field__control {
    font-weight: 600;
    font-size: 22px;
    -webkit-text-fill-color: #1a1a1a;
  }
  .van-key--blue {
    background: #00ac67 !important;
  }
}
</style>
