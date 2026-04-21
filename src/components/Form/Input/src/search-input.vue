<template>
  <div class="sn-search-input">
    <div class="content">
      <i class="fs14 iconfont icon-sousuo c777 mr10"></i>
      <span class="text placeholder" v-if="!props.modelValue">{{
        props.placeholder
      }}</span>
      <span class="text c1a1" v-else>{{ props.modelValue }}</span>
      <div class="clear" @click.stop="handleClear" v-if="props.modelValue">
        <i class="iconfont icon-shanchu"></i>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  modelValue: String,
  placeholder: {
    type: String,
    default: '搜索'
  }
});
const emit = defineEmits(['clear']);
function handleClear() {
  emit('clear');
}
</script>

<style lang="scss">
.sn-search-input {
  background: #fff;
  padding: 6px 10px;
  .content {
    background: #f3f3f3;
    border-radius: 4px;
    height: 36px;
    padding-left: 10px;
    display: flex;
    align-items: center;
    position: relative;
    i {
      color: #79797a;
      margin-right: 8px;
    }
    .text {
      font-size: 16px;
      color: #63696f;
      font-weight: 500;
    }
    .placeholder {
      font-size: 14px;
      color: #79797a;
    }
    .c1a1 {
      color: #1a1a1a;
    }
    .clear {
      width: 50px;
      height: 100%;
      position: absolute;
      right: 0;
      text-align: right;
      line-height: 37px;
      .icon-shanchu {
        color: #a9a9a9;
        font-size: 14px !important;
      }
    }
  }
}
</style>
