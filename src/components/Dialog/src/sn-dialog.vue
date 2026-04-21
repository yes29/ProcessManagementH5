<template>
  <van-dialog
    v-model:show="showDialog"
    class="sn-dialog"
    v-if="showDialog"
    show-cancel-button
    :title="props.title"
    @confirm="handleConfirm"
    @close="handleClose"
  >
    <config-provider :theme-vars="themeVars">
      <component
        :is="props.body"
        v-if="props.body"
        ref="dobyRef"
        :dataVo="props.dataVo"
        :editType="props.editType"
      >
      </component>
    </config-provider>
  </van-dialog>
</template>
<script lang="ts" setup>
import { provide, ref } from 'vue';
// import { PropType } from 'vue';
import { themeVars } from '@/utils/common';
import { $post } from '@/utils/request';
import { ConfigProvider } from 'vant';
const props = defineProps({
  title: String,
  body: String,
  submitApi: String,
  btnConfirm: Function,
  editType: {
    type: String,
    default: 'edit'
  },
  dataVo: {
    type: Object,
    default: () => {
      return {};
    }
  },
  closeDialog: Function
});
const dobyRef = ref({ mainForm: {} });
const showDialog = ref(true);
provide('closeDialog', handleClose);

function handleClose(res: any) {
  showDialog.value = false;
  if (props.closeDialog && res && res.code === 0) {
    props.closeDialog(res.data);
  }
}

async function handleConfirm() {
  try {
    const mainForm = dobyRef.value.mainForm;
    if (props.btnConfirm) {
      props.btnConfirm(mainForm, self);
    }
    if (props.submitApi) {
      await $post(props.submitApi, mainForm);
    }
  } catch (err) {
    console.log(err);
  }
}
</script>
<style lang="scss">
.sn-dialog {
  border-radius: 4px;
  .van-dialog__content {
    padding: 16px;
  }
  .van-dialog__confirm .van-button__text {
    color: #07c160;
  }
}
</style>
