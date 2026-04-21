<template>
  <van-submit-bar
    class="sn-submit-bar btn-dom"
    :button-text="props.buttonText"
    :loading="props.loading"
    :disabled="props.disabled"
    @submit="onSubmit"
    button-type="primary"
  >
    <slot></slot>
  </van-submit-bar>
</template>
<script lang="ts" setup>
const props = defineProps({
  buttonText: String,
  loading: Boolean,
  disabled: Boolean
});

const emit = defineEmits(['onSubmit']);
function onSubmit() {
  emit('onSubmit', {});
}
</script>
<style lang="scss">
.sn-submit-bar {
  font-size: 16px;
  border-radius: 4px 4px 0px 0;
  // border-top: 1px solid #d5d7dc;
  box-shadow: 0px -1px 6px 1px rgba(198, 203, 213, 0.24);
  .van-submit-bar__bar {
    padding: 12px;
    height: 60px;
    z-index: 0;
  }
  .van-button {
    border-radius: 4px;
    font-size: 16px;
  }
}
</style>
