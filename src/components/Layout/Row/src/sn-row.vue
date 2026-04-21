<template>
  <van-row class="sn-row" :gutter="props.gutter" :wrap="props.wrap">
    <slot></slot
  ></van-row>
</template>
<script lang="ts" setup>
const props = defineProps({
  gutter: [String, Number],
  wrap: {
    type: Boolean,
    default: true
  }
});
</script>
<style>
.sn-row {
  word-break: break-all;
}
</style>
