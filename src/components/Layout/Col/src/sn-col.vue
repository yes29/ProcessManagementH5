<template>
  <van-col :span="props.span" :offset="props.offset" :tag="props.tag">
    <slot></slot>
  </van-col>
</template>
<script lang="ts" setup>
const props = defineProps({
  span: [String, Number],
  offset: [String, Number],
  tag: String
});
</script>
