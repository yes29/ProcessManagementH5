<template>
  <div class="sn-select">
    <div class="cell-item" @click="openPopup">
      <span class="label">{{ props.label }}</span>
      <div class="chip-list">
        <template v-if="selectedList.length === 0">
          <span class="placeholder">请选择</span>
        </template>
        <template v-else>
          <van-tag
            v-for="(item, index) in visibleList"
            :key="index"
            closeable
            :color="props.tagColor"
            :text-color="props.tagTextColor"
            @click.stop
            @close="removeItem(item)"
            class="tag-text"
          >
            {{ item.label || item.name }}
          </van-tag>
          <van-tag
            v-if="selectedList.length > 2"
            :color="props.tagColor"
            :text-color="props.tagTextColor"
          >
            ...
          </van-tag>
        </template>
      </div>
      <van-icon name="arrow" class="arrow-icon" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { $popup, findListByIdsStr } from '@/utils/common';
import { $post } from '@/utils/request';
import { computed, PropType, ref, watch } from 'vue';
import SelectPopup from './select-popup.vue';

const props = defineProps({
  modelValue: [Array, String, Number] as PropType<any>,
  apiCode: String,
  apiPage: String,
  remoteApi: String,
  params: Object,
  remoteParams: Object,
  placeholder: String,
  label: String,
  height: String,
  showBtn: { type: Boolean, default: true },
  title: { type: String, default: '' },
  isSearch: { type: Boolean, default: false },
  multiple: { type: Boolean, default: false },
  berforeList: { type: Function, default: (list: any) => list },
  isArray: { type: Boolean, default: false },
  tagColor: { type: String, default: '#D6F7EE' },
  tagTextColor: { type: String, default: '#019A72' }
});

const emit = defineEmits(['update:modelValue', 'change', 'changeList']);
const selectedList = ref<any[]>([]);
const visibleList = computed(() => selectedList.value.slice(0, 2));
const dictCode = ref<any[]>([]);

watch(
  () => props.modelValue,
  async (val: any) => {
    // console.log('当前接收的是', val);
    selectedList.value = findListByIdsStr(dictCode.value, val, 'id');
  }
);

getOptions();
async function getOptions() {
  const res = await $post(
    props.apiPage || props.remoteApi,
    props.params || props.remoteParams
  );
  dictCode.value = res;
  selectedList.value = findListByIdsStr(dictCode.value, props.modelValue, 'id');
  // personList.value = res;
}

function openPopup() {
  $popup(SelectPopup, {
    title: props.title,
    height: props.height || '48%',
    isBtn: false,
    position: 'bottom',
    dataVo: {
      ...props,
      dictCode: dictCode.value,
      selectedList: [...selectedList.value]
    },
    onClickRow: data => {
      selectedList.value = data.selectedList;
      emit('update:modelValue', data.value);
      emit('change', data.currentItem);
      emit('changeList', data.selectedList);
    }
  });
}

function removeItem(item: any) {
  selectedList.value = selectedList.value.filter(i => i.id !== item.id);
  let value: any = selectedList.value.map(i => i.id);
  if (!props.multiple) value = value[0] || '';
  if (!props.isArray && props.multiple) value = value.join(',');
  emit('update:modelValue', value);
  emit('change', item);
  emit('changeList', selectedList.value);
}
</script>

<style lang="scss" scoped>
.cell-item {
  display: flex;
  align-items: center;
  padding: 10px 2px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  .label {
    font-size: 15px;
    color: #505050;
    margin-right: 22px;
    white-space: nowrap;
  }
  .placeholder {
    font-size: 15px;
    color: #a3a3a3;
  }
  .chip-list {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
  }
  .arrow-icon {
    color: #999;
    margin-left: 8px;
  }
}

.van-tag {
  height: 26px;
  line-height: 26px;
  padding: 0 8px;
  font-size: 13px;
  background: #d6f7ee !important;
  color: #019a72 !important;
  border: none;
}
:deep(.van-tag__close) {
  position: absolute;
  top: -8px;
  right: -8px;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  border-radius: 50%;
  font-size: 8px;
  padding: 3px;
}
</style>
