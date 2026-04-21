<template>
  <div class="sn-tag-picker">
    <van-radio-group
      v-if="single"
      v-model="selectedValue"
      @change="handleChange"
    >
      <div class="tag-list">
        <div
          class="tag-item"
          :class="{ active: selectedValue === item.key }"
          v-for="item in options"
          :key="item.key"
          @click="selectedValue = item.key"
        >
          {{ item.label }}
        </div>
      </div>
    </van-radio-group>

    <van-checkbox-group v-else v-model="selectedValues" @change="handleChange">
      <div class="tag-list">
        <div
          class="tag-item"
          :class="{ active: selectedValues.includes(item.key) }"
          v-for="item in options"
          :key="item.key"
          @click="toggleItem(item.key)"
        >
          {{ item.label }}
        </div>
      </div>
    </van-checkbox-group>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';

interface Option {
  label: string;
  key: string | number;
}

type ValueType = string | number;
type ModelValue = ValueType | ValueType[];

const props = defineProps({
  modelValue: [
    String,
    Number,
    Array
  ] as unknown as import('vue').PropType<ModelValue>,
  single: { type: Boolean, default: false },
  options: {
    type: Array as import('vue').PropType<Option[]>,
    default: () => []
  }
});

const emit = defineEmits<{
  'update:modelValue': [value: ModelValue];
}>();

const selectedValue = ref<ValueType>('');
const selectedValues = ref<ValueType[]>([]);

watch(
  () => props.modelValue,
  val => {
    if (props.single) {
      selectedValue.value = val as ValueType;
    } else {
      selectedValues.value = Array.isArray(val) ? [...val] : [];
    }
  },
  { immediate: true }
);

function toggleItem(key: ValueType) {
  const index = selectedValues.value.indexOf(key);
  let newValues: ValueType[] = [];

  if (index > -1) {
    // 取消选中
    newValues = selectedValues.value.filter(item => item !== key);
  } else {
    // 选中
    newValues = [...selectedValues.value, key];
  }

  selectedValues.value = newValues;

  emit('update:modelValue', newValues);
}

// 单选逻辑
function handleChange() {
  if (props.single) {
    emit('update:modelValue', selectedValue.value);
  }
}
</script>

<style lang="scss" scoped>
.sn-tag-picker {
  width: 100%;
  .tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
  }
  .tag-item {
    padding: 9px 22px;
    font-size: 16px;
    color: #555;
    height: 40px;
    background: #f1f1f1;
    border-radius: 5px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .tag-item.active {
    background: #d6f7ee;
    color: #019a72;
    font-weight: 700;
  }
}
</style>
