<template>
  <div class="popup-content">
    <van-search
      v-model="searchKey"
      v-if="props.dataVo.isSearch"
      placeholder="搜索"
      @search="remoteMethod"
      class="search-input"
    />

    <div class="tag-grid" :style="tagGridStyle">
      <div
        v-for="item in filteredList"
        :key="item.id"
        class="tag-item"
        :class="{ active: isSelected(item) }"
        @click="handleSelect(item)"
      >
        {{ item.label || item.name }}
      </div>
    </div>

    <sn-button
      round
      block
      bottomFixed
      slotBottomBtn
      v-if="props.dataVo.showBtn"
    >
      <template #slotBottomBtn>
        <div class="bottom-row">
          <sn-button type="gray" @click="onReset">取消</sn-button>
          <sn-button @click="onSubmit">确定</sn-button>
        </div>
      </template>
    </sn-button>
  </div>
</template>

<script lang="ts" setup>
import { $post } from '@/utils/request';
import { computed, inject, ref } from 'vue';

const props = defineProps({
  dataVo: Object
});
const onClickRow = inject('onClickRow') as any;
const closePopup = inject('closePopup') as any;
const searchKey = ref('');
const operation = ref<any[]>([]);
const selectedList = ref<any[]>(props.dataVo?.selectedList || []);
const data = ref({});
const filteredList = computed(() => {
  if (!searchKey.value) return operation.value;
  return operation.value.filter(item =>
    (item.label || item.name).includes(searchKey.value)
  );
});

const isSelected = (item: any) =>
  selectedList.value.some(i => i.id === item.id);

const tagGridStyle = computed(() => {
  const height = props.dataVo?.height || '48%';
  const titleHeight = props.dataVo?.title ? 75 : 0;
  const btnHeight = props.dataVo?.showBtn ? 80 : 0;
  const searchHeight = props.dataVo?.isSearch ? 75 : 0;

  return {
    maxHeight: `calc(${height} - ${titleHeight + btnHeight + searchHeight}px)`
  };
});

getPageList();
function berforeList(list) {
  if (props.dataVo?.berforeList) {
    return props.dataVo?.berforeList(list);
  }
  return list;
}

async function getPageList() {
  const params = {
    query: { pageNum: 1, pageSize: 10000 },
    entity: { ...props.dataVo.remoteParams, keyword: '' }
  };
  const res = await $post(props.dataVo.remoteApi, {
    ...params,
    ...props.dataVo.remoteParams
  });
  if (res) {
    const list = res.rows || res.records || res.resultData?.records || res;
    operation.value = berforeList(list);
  }
}

async function remoteMethod(query: string) {
  if (!query) {
    getPageList();
    return;
  }

  operation.value = [];
  if (props.dataVo.remoteApi) {
    const res = await $post(props.dataVo.remoteApi, {
      ...props.dataVo.remoteParams,
      keyword: query
    });
    operation.value = berforeList(res);
  }
}

function handleSelect(item: any) {
  if (props.dataVo.multiple) {
    const index = selectedList.value.findIndex(i => i.id === item.id);
    if (index > -1) {
      selectedList.value.splice(index, 1);
    } else {
      selectedList.value.push(item);
    }
  } else {
    selectedList.value = [item];
  }

  let value: any = selectedList.value.map(i => i.id);
  if (!props.dataVo.multiple) value = value[0] || '';
  if (!props.dataVo.isArray && props.dataVo.multiple) value = value.join(',');

  data.value = {
    selectedList: selectedList.value,
    name: item.label || item.name,
    currentItem: item,
    value
  };

  if (!props.dataVo.showBtn) {
    onClickRow(data.value);
    if (!props.dataVo.multiple) {
      closePopup();
    }
  }
}

// 重置选中
function onReset() {
  closePopup();
}

// 确定选中
function onSubmit() {
  onClickRow(data.value);
  closePopup();
}
</script>

<style lang="scss">
.popup-content {
  height: 100%;
  .van-field__control {
    font-weight: 400;
    font-size: 16px;
  }
  .van-search__field {
    height: 40px;
  }
  .van-search {
    padding: 15px 0;
  }
  .van-search__content {
    background: #fff;
    border: 1px solid #dddddd;
    height: 40px;
    border-radius: 5px;
  }
  .tag-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    overflow-y: auto;
    padding: 5px 0;

    .tag-item {
      padding: 8px;
      text-align: center;
      background: #f1f1f1;
      border-radius: 5px;
      font-size: 14px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 80px;

      &.active {
        background: #d6f7ee;
        color: #019a72;
        font-weight: bold;
      }
    }
  }

  // .search-filtrate-page {
  //   justify-content: space-around !important;
  //   display: flex !important;
  // }
  // .sn-button {
  //   width: 162px !important;
  //   height: 50px;
  // }
}
</style>
