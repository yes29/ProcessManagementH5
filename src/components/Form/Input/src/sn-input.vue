<template>
  <div class="sn-input" ref="iRef" @focusout="handleFocusOut">
    <van-field
      v-model="temValue"
      class="field"
      :type="props.type"
      :size="props.size"
      :class="props.typeClass"
      :label="props.label"
      :maxlength="props.maxlength"
      :inputAlign="props.inputAlign"
      :placeholder="
        props.placeholder ? props.placeholder : '请输入' + props.label
      "
      :labelWidth="props.labelWidth"
      :autofocus="props.autofocus"
      :readonly="
        linkSource != 'pc' &&
        (props.editType !== 'edit' || props.type === 'number' || props.link)
      "
      :adjust-position="true"
      @blur="handleBlur"
      @focus="handleFocus"
      @click="onInClick"
      :show-word-limit="showWordLimit"
      @update:model-value="change"
      ><template #right-icon
        ><span v-if="props.unit">{{ props.unit }}</span>
        <i
          v-if="props.link"
          class="iconfont icon-biaodansanjiao"
        ></i> </template
    ></van-field>
    <number-keyboard
      v-if="showNumberKeyboard"
      :showPopup="showNumberKeyboard"
      :placeholder="
        props.placeholder ? props.placeholder : '请输入' + props.label
      "
      @handleClose="showNumberKeyboard = false"
      close-button-text="确认"
      @change="change"
      @blur="handleBlur"
      v-model="temValue"
    ></number-keyboard>
  </div>
</template>
<script lang="ts" setup>
// import { indexStore } from '@/store';
import { $msgError, getStorage, toFixed } from '@/utils/common';
import { CellSize, FieldTextAlign, FieldType } from 'vant';
import { inject, PropType, ref, watch } from 'vue';
import NumberKeyboard from './number-keyboard.vue';
// const store = indexStore();
const props = defineProps({
  modelValue: [String, Number],
  type: String as PropType<FieldType>,
  size: String as PropType<CellSize>,
  showWordLimit: Boolean,
  styleType: String,
  isGreaterZero: Boolean,
  link: Boolean,
  maxValue: Number,
  minValue: Number,
  typeClass: String,
  label: String,
  inputAlign: String as PropType<FieldTextAlign>,
  maxlength: Number,
  unit: String,
  labelWidth: String,
  isInt: Boolean,
  remindMsg: String,
  toFixed: {
    type: Number,
    default: 0
  },
  autofocus: {
    type: Boolean,
    default: false
  },
  showMaxMsg: {
    type: Boolean,
    default: true
  },
  placeholder: String,
  editType: {
    type: String,
    default: () => {
      return 'edit';
    }
  }
});
//访问来源：PC不弹自定义键盘
const linkSource = getStorage('linkSource');
// 变量
// const store = indexStore(); // 测边栏
const emit = defineEmits(['update:modelValue', 'change', 'blur', 'click']);
const temValue = ref(props.modelValue) as any;
const showNumberKeyboard = ref(false);
const iRef = ref(null);

// watch区
watch(
  () => props.modelValue,
  async (val: any) => {
    // console.log('当前接收的是', val);
    temValue.value = verifyValue(val);
  }
);

function verifyValue(val: any) {
  if (props.maxValue || props.maxValue === 0) {
    if (val && val > props.maxValue && props.showMaxMsg) {
      $msgError(props.remindMsg || `请输入少于或等于${props.maxValue}的数据！`);
      val = val <= props.maxValue ? val : props.maxValue;
      //console.log('当前输入的值是', val);
    }
  }
  if (props.minValue || props.minValue === 0) {
    if (val && props.minValue > val) {
      $msgError(props.remindMsg || `请输入大于或等于${props.minValue}的数据！`);
      val = val >= props.minValue ? val : props.minValue;
    }
  }
  // 限制小数点位数;
  if (props.minValue && props.toFixed) {
    val = toFixed(val, props.toFixed);
  }
  // 限制整数类型
  if (props.isInt) {
    const regexp = /^-?[0-9]\d*$/;
    if (val && !regexp.test(val)) {
      $msgError('请输入整数！');
    }
    val = parseInt(val);
  }
  emit('update:modelValue', val);
  return val;
}
// change 数据变化
function change(value: string | number) {
  // console.log('123', value);
  const result = verifyValue(value);
  temValue.value = result;
  //发射更新数据
  emit('change', temValue.value);
}

function handleBlur() {
  // store.setFocus(false);
  if (props.toFixed && temValue.value) {
    temValue.value = toFixed(Number(temValue.value), props.toFixed);
    change(Number(temValue.value));
  }
  if (props.isGreaterZero && temValue.value && Number(temValue.value) <= 0) {
    temValue.value = '';
    $msgError('请输入大于0的数字');
    change(temValue.value);
  }
  emit('blur', temValue.value);
  // store.setInnerHeight(window.innerHeight);
}

const keyboarDinterspace: any = inject('keyboarDinterspace');
function handleFocus() {
  // store.setFocus(true);
  const ele = iRef.value as any;
  setTimeout(() => {
    keyboarDinterspace && keyboarDinterspace(ele.getBoundingClientRect().top);
  }, 500);
}

// function handleFocusIn(e) {
//   document.addEventListener('visibilitychange', () => {
//     self.visibilityChange();
//   });
// }
function handleFocusOut() {
  document.body.scrollIntoView(false);
  setTimeout(() => {
    window.scrollTo(0, 0);
  }, 100);
}

function onInClick() {
  if (props.link || props.editType == 'click') {
    emit('click');
    return;
  }
  if (props.type === 'number' && linkSource != 'pc') {
    showNumberKeyboard.value = true;
  }
}
</script>

<style lang="scss">
.sn-input {
  .van-cell.van-field {
    min-height: 50px;
    line-height: 30px;
    // font-weight: 500;
    color: #2d2d2d;
    border-radius: 4px;
  }
  .van-field__label {
    color: #505050;
  }
  .van-field__right-icon {
    color: #1a1a1a;
    // font-weight: 500;
  }
  .van-field__body {
    // font-weight: 500;
    font-size: 15px;
    // .van-field__control {
    //   font-weight: 500;
    // }
  }
  .van-field__right-icon {
    font-size: 15px;
  }
}
</style>
