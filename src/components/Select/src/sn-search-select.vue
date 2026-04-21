<template>
  <div class="base-search">
    <!-- 顶部导航 -->
    <div class="search-header">
      <van-icon name="arrow-left" @click="$emit('close')" />
      <div class="title">搜索</div>
    </div>

    <!-- 搜索框 -->
    <van-search
      v-model="keyword"
      placeholder="请输入搜索关键词"
      clearable
      autofocus
      @search="fetchList"
    />

    <!-- 列表 -->
    <div class="list-wrap">
      <van-cell
        v-for="item in showList"
        :key="item.id"
        clickable
        @click="handleSelect(item)"
      >
        <van-radio
          :name="item.id"
          v-model="checkedId"
          label-disabled
        >
          <span v-html="highLight(item.name)"></span>
        </van-radio>
      </van-cell>

      <van-empty v-if="showList.length === 0 && keyword" description="暂无数据" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { $post } from '@/utils/request';
import { computed, ref, watch } from 'vue';

const props = withDefaults(
  defineProps<{
    apiPage?: string
    remoteApi?: string
    params?: any
    remoteParams?: any
    modelValue?: string | number | string[]
    labelKey?: string // 显示字段 默认 name
    valueKey?: string // 值字段 默认 id
  }>(),
  {
    labelKey: 'name',
    valueKey: 'id'
  }
)

const emit = defineEmits(['close', 'update:modelValue', 'change'])

const keyword = ref('')
const list = ref<any[]>([])
const checkedId = ref(props.modelValue)

// 模拟你的 getOptions()
async function fetchList() {
  if (!props.apiPage && !props.remoteApi) return

  try {
    const res = await $post(
      props.apiPage || props.remoteApi,
      {
        ...props.params,
        ...props.remoteParams,
        name: keyword.value // 把搜索关键字传给后端
      }
    )
    list.value = res || []
  } catch (err) {
    list.value = []
  }
}

// 搜索关键字变化时请求接口
watch(keyword, () => {
  fetchList()
})

// 最终展示列表
const showList = computed(() => list.value)

// 选择
function handleSelect(item: any) {
  const val = item[props.valueKey]

  if (checkedId.value === val) {
    checkedId.value = '' // 反选
    emit('update:modelValue', '')
    emit('change', null)
  } else {
    checkedId.value = val
    emit('update:modelValue', val)
    emit('change', item)
  }
}

// 高亮
function highLight(text: string) {
  if (!keyword.value) return text
  const k = keyword.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text.replace(new RegExp(`(${k})`, 'gi'), '<span style="color:#00a054">$1</span>')
}
</script>

<style lang="scss" scoped>
.base-search {
  height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;

  .search-header {
    display: flex;
    align