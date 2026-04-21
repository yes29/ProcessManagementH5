<template>
  <div class="sn-dropdown-menu">
    <van-dropdown-menu active-color="#00AC67" ref="dropdownRef">
      <van-dropdown-item
        @change="onChange"
        @opened="onOpen"
        v-model="temValue"
        :options="options"
        :class="props.className"
      />
    </van-dropdown-menu>
  </div>
</template>

<script lang="ts" setup>
import { DropdownItemOption } from 'vant';
import { ref, watch } from 'vue';

const props = defineProps({
  modelValue: [String, Number],
  className: String,
  options: {
    type: Object,
    default: () => {
      return [];
    }
  }
});
const dropdownRef = ref(null);
const emit = defineEmits(['update:modelValue', 'change', 'open']);
const temValue = ref(props.modelValue) as any;
watch(
  () => props.modelValue,
  () => {
    temValue.value = props.modelValue;
  }
);
const options = props.options as DropdownItemOption[];
// 筛选
function onChange(value: number) {
  const item = options.find(n => n.value == value);
  emit('update:modelValue', value);
  emit('change', item);
}
function onOpen() {
  emit('open');
}
</script>

<style lang="scss">
.sn-dropdown-menu {
  width: 100%;
  .van-dropdown-menu__bar {
    box-shadow: none;
    border: 1px solid #d8dadd;
    border-radius: 50px;
    color: #63696f;
    font-size: 14px;
    height: 36px;
  }
  .van-dropdown-menu__bar--opened {
    border-color: transparent transparent #00ac67 #00ac67;
    background: #f3f8f3;
    border: 1px solid #acd3c3;
    .van-dropdown-menu__title:after {
      border-color: transparent transparent #00ac67 #00ac67;
    }
  }
  .van-dropdown-menu__item {
    justify-content: space-between;
    padding: 0 10px;
  }
  .van-dropdown-menu__title {
    width: 95%;
    padding-right: 10px;
    font-weight: 500;
  }
  .van-dropdown-menu__title:after {
    border-color: transparent transparent #83858c #83858c;
  }
  .van-dropdown-item__content {
    padding: 8px 0;
    .van-dropdown-item__option--active {
      background: #f2f8f6;
      .van-cell__title {
        color: #00a054;
      }
      .van-cell__value {
        color: #00a054;
      }
      i {
        display: none;
      }
    }
    .van-cell {
      padding-left: 24px;
      height: 50px;
      line-height: 30px;
    }
    .van-cell__title {
      font-size: 16px;
      color: #1a1a1a;
    }
    .van-cell__value {
      font-size: 16px;
      color: #1a1a1a;
    }
  }
}
</style>
