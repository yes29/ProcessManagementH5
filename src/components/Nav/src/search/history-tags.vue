<template>
  <div class="history-tags">
    <div class="top">
      <span>最近搜索</span>
      <i class="iconfont icon-qingkongzuijinsousuo" @click="onClear"></i>
    </div>
    <div class="list">
      <span
        class="tag"
        v-for="(item, index) in props.list"
        :key="index"
        @click="onClick(item)"
      >
        {{ item }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  list: {
    type: Object,
    default: () => {
      return [];
    }
  }
});
const emit = defineEmits(['clear', 'click']);
function onClick(tag: string) {
  emit('click', tag);
}
function onClear() {
  emit('clear');
}
</script>

<style lang="scss">
.history-tags {
  padding: 20px;
  .top {
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
    span {
      font-weight: 600;
      font-size: 16px;
    }
    i {
      color: #79797a;
    }
  }
  .tag {
    margin: 10px 10px 0 0;
    padding: 5px 16px;
    display: inline-block;

    border-radius: 15px;
    background: #f2f2f2;
  }
}
</style>
