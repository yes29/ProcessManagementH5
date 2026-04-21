<template>
  <div class="sn-material-tag" :class="tagInfo.tagClass">
    {{ tagInfo.tagText }}
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';

const props = defineProps({
  isFixed: String
});

const tagInfo = computed(() => {
  const val = props.isFixed + '';
  if (val === '1') {
    return { tagText: '定', tagClass: 'tag-blue' };
  } else if (val === '2') {
    return { tagText: '散', tagClass: 'tag-purple' };
  } else {
    return { tagText: '非', tagClass: 'tag-green' };
  }
});
</script>
<style lang="scss">
.sn-material-tag {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-right: 6px;
  font-weight: 400;
  font-size: 12px;
  color: #008e69;
  line-height: 16px;
  &.tag-green {
    border-radius: 16px 16px 16px 16px;
    border: 1px solid #15bc90;
    color: #008e69;
  }
  &.tag-blue {
    color: #0084ef;
    border-radius: 16px 16px 16px 16px;
    border: 1px solid #56b5ef;
  }
  &.tag-purple {
    color: #971fd2;
    border-radius: 16px 16px 16px 16px;
    border: 1px solid #c183ff;
  }
}
</style>
