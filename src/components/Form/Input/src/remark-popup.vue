<template>
  <sn-page
    :title="props.title"
    class="remark-popup"
    :class="{ short: props.config.maxlength === '20' }"
    ><sn-input
      v-model="mainForm.remark"
      typeClass="bgf6f"
      type="textarea"
      labelWidth="0"
      :maxlength="props.config.maxlength || 200"
      :showWordLimit="true"
      :placeholder="props.config.placeholder || '请填写备注'"
      @change="handleChange"
    ></sn-input>
    <sn-button :block="true" size="large" @click="handleSubmit">确定</sn-button>
  </sn-page>
</template>

<script lang="ts" setup>
import { inject, ref } from 'vue';
const onConfirm = inject('onConfirm') as any;
const closePopup = inject('closePopup') as any;
const props = defineProps({
  title: {
    type: String,
    default: '备注'
  },
  config: {
    type: Object,
    default: () => {
      return {};
    }
  },
  dataVo: {
    type: Object,
    default: () => {
      return {};
    }
  }
});

const emit = defineEmits(['update:modelValue']);
const mainForm = ref({
  remark: props.dataVo.remark
});

function handleChange(value: string) {
  emit('update:modelValue', value.trim());
}
function handleSubmit() {
  mainForm.value.remark = mainForm.value.remark.trim();
  onConfirm(mainForm.value);
  closePopup();
}

defineExpose({ mainForm });
</script>
<style lang="scss">
.remark-popup {
  background: #f4f5f6;
  .van-cell {
    margin: 12px 12px 20px;
    width: auto;
    background: #fff;
    border-radius: 4px;
  }
  textarea {
    height: 100px;
  }
  .sn-button {
    margin: 12px 12px 20px;
    font-weight: 500;
    font-size: 16px;
    .van-button {
      height: 46px;
    }
  }
}
.remark-popup.short {
  textarea {
    height: 40px;
  }
}
</style>
