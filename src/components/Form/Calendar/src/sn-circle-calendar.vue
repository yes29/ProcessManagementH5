<template>
  <div class="sn-circle-calendar">
    <van-field
      v-model="temValue"
      readonly
      clickable
      placeholder="选择日期"
      left-icon="calendar-o"
      class="date-field"
      @click="openCalendar"
    />
  </div>
  <!-- 日期选择弹窗 -->
  <van-popup
    v-model:show="showDatePicker"
    @close="handleClose"
    position="bottom"
  >
    <van-calendar
      v-model="temValue"
      :poppable="false"
      format="YYYY.MM.DD"
      @confirm="handleConfirm"
      :style="{ height: '500px' }"
      @cancel="showDatePicker = false"
    />
  </van-popup>
</template>
<script lang="ts" setup>
import { ref, watch } from 'vue';
const props = defineProps({
  modelValue: [String, Number]
});

const temValue = ref(props.modelValue) as any;
const showDatePicker = ref(false);
const emit = defineEmits(['update:modelValue', 'change', 'open', 'close']);
const openCalendar = () => {
  showDatePicker.value = true;
  emit('open');
};

watch(
  () => props.modelValue,
  async (val: any) => {
    temValue.value = val;
  }
);

// 确认选择日期
const handleConfirm = (date: Date) => {
  // console.log('选择的日期:', date);
  // date是Date对象，先转为YYYY-MM-DD字符串，再替换为.
  const ymd = date.toISOString().split('T')[0]; // 得到YYYY-MM-DD
  temValue.value = ymd.replace(/-/g, '.'); // 转为YYYY.MM.DD
  showDatePicker.value = false;
  emit('update:modelValue', temValue.value);
  emit('change', temValue.value);
};
const handleClose = () => {
  showDatePicker.value = false;
  emit('close');
};
</script>
<style lang="scss">
.sn-circle-calendar {
  /* 日期输入框样式 */
  .date-field {
    margin: 8px 0;
    border-radius: 5px 5px 5px 5px;
    border: 1px solid #dddddd;
    line-height: 32px;
    padding: 3px 8px !important;
    /* 输入框内文字颜色 */
  }
  /* 日历图标靠左对齐 */
  .van-field__left-icon {
    font-size: 20px;
    color: #969799; /* 对应 c969 */
    margin-right: 8px;
  }
}
</style>
