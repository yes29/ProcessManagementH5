<template>
  <div class="list-main">
    <van-pull-refresh v-model="store.listTopLoading" @refresh="onRefresh">
      <van-list
        v-model:loading="store.listBottomLoading"
        :class="store.checked.length ? 'addHeight' : ''"
        :finished="store.listFinished"
        finished-text="没有更多了"
        offset="300"
        :immediate-check="false"
        @load="onLoad"
      >
        <van-checkbox-group v-model="store.checked">
          <van-cell-group>
            <template v-for="(item, index) in store.listData" :key="index">
              <!-- 设置了农事指导超量的标记 -->
              <span
                class="excessFlag"
                v-if="
                  item.showExcessFlag &&
                  (!props.disabledKey ||
                    (item[props.disabledKey] && item[props.disabledKey] > 0))
                "
              ></span>
              <van-cell
                :isLabel="true"
                @click="handleClick(item, index, 1)"
                v-if="
                  !props.disabledKey ||
                  (item[props.disabledKey] && item[props.disabledKey] > 0)
                "
                :class="
                  (props.disabledKey &&
                    (!item[props.disabledKey] ||
                      item[props.disabledKey] < 0)) ||
                  props.disabledFunc(item) ||
                  item.disabled
                    ? 'disabled-row'
                    : ''
                "
              >
                <template #title>
                  <span class="custom-title">{{ item.name }}</span>
                  <span class="subtitle">
                    <slot name="subtitle" :row="item"> </slot
                  ></span>
                </template>
                <template #right-icon v-if="!item.disabled">
                  <div class="ta_r">
                    <slot name="right" :row="item"> </slot>
                  </div>
                  <span v-if="props.unCheck"></span>
                  <span
                    v-else-if="
                      (props.disabledKey &&
                        (!item[props.disabledKey] ||
                          item[props.disabledKey] < 0)) ||
                      props.disabledFunc(item)
                    "
                    class="fs12"
                  >
                    <span v-if="props.disabledKey == 'stockQuantity'"
                      >暂无库存</span
                    >
                  </span>
                  <van-checkbox
                    v-else
                    :label-disabled="true"
                    :ref="el => (checkboxRefs[index] = el)"
                    icon-size="15px"
                    checked-color="#00ac67"
                    :name="item.id"
                    @click.stop="handleClick(item, index, 2)"
                  />
                </template>
                <template #label>
                  <span class="status">
                    <slot name="status" :row="item"> </slot
                  ></span>
                </template> </van-cell
            ></template>
          </van-cell-group>
        </van-checkbox-group>
      </van-list>
    </van-pull-refresh>
  </div>
</template>

<script lang="ts" setup>
import { showToast } from 'vant';
import { ref, toRaw } from 'vue';
import { selectStore } from './select-store';
import { selectListProps } from './select.type';
const props = defineProps({
  ...selectListProps
});
const emit = defineEmits(['onSelect']);
const store = selectStore(); // 状态管理
store.listApi = props.listApi || '';
store.listParams = toRaw(props.listParams);
store.setListBeforeParams(props.listBeforeParams);
store.setListBeforeList(props.listBeforeList);
const checkboxRefs = ref([]) as any;

function handleClick(item: any, index: number, type: number) {
  if (item.disabled) return;
  if (
    (props.disabledKey &&
      (!item[props.disabledKey] || item[props.disabledKey] < 0)) ||
    props.disabledFunc(item)
  ) {
    console.log('disabledKey', props.disabledKey);
    if (props.disabledKey == 'predictStockQuantity') showToast('库存不足');
    return;
  }
  if (props.radio) {
    console.log('单选进入');
    //清空单选数据
    store.checked = [] as any;
    store.checked.includes(item.id);
    //checkboxRefs.value[index].toggle();
    return emit('onSelect', item);
  }
  // 多选
  if (props.disabledKey && item[props.disabledKey] == 0) return;
  if (type == 1) {
    // type==1是行的点击需要手动切换复选框状态
    checkboxRefs.value[index].toggle();
  }
  // sidebar badge的选择数量修改
  if (store.checked.includes(item.id)) {
    //添加数据
    store.checkedObj.set(item.id, item);
    // badgeObjMap对象修改badge 左侧分类
    let flag = store.badgeObj.has(item[store.searchKey]);
    store.badgeObj.set(
      item[store.searchKey],
      flag ? store.badgeObj.get(item[store.searchKey]) + 1 : 1
    );
    console.log('badgeObj', store.badgeObj);
    // 修改badge 顶部农资分类
    if (store.searchKey == 'categoryId' && store.materialTypeList.length) {
      for (const k of store.materialTypeList) {
        if (item.ancestors.includes(k.id)) k.badge += 1;
      }
      flag = store.badgeObj.has(item.dictVal);
      store.badgeObj.set(
        item.dictVal,
        flag ? store.badgeObj.get(item.dictVal) + 1 : 1
      );
    }
  } else {
    // 删除数据
    store.checkedObj.delete(item.id);
    // badgeObjMap对象初始化badge 左侧分类
    store.badgeObj.set(
      item[store.searchKey],
      store.badgeObj.get(item[store.searchKey]) - 1
    );
    // 修改badge 顶部农资分类
    if (store.searchKey == 'categoryId' && store.materialTypeList.length) {
      for (const k of store.materialTypeList) {
        if (item.ancestors.includes(k.id)) k.badge -= 1;
      }
      store.badgeObj.set(item.dictVal, store.badgeObj.get(item.dictVal) - 1);
    }
  }
}
// 下拉加载更新
const onRefresh = () => {
  store.getListData('init');
};
// 加载下一页数据
const onLoad = () => {
  store.getListData();
};
</script>

<style lang="scss">
.list-main {
  flex: 1;
  overflow: hidden;
  background: #fff;
  width: 100%;
  height: calc(100vh - 46px);
  padding-bottom: 100px;
  overflow: scroll;
  .van-cell-group {
    color: #999;
    margin-top: -1px;
    .excessFlag {
      display: block;
      width: 5px;
      height: 5px;
      background: #165dff;
      border-radius: 100%;
      position: relative;
      z-index: 2;
      top: 28px;
      left: 5px;
    }
    .van-cell {
      align-items: center;
    }
    .van-cell__title {
      font-weight: 500;
      font-size: 16px;
      color: #1a1a1a;
      display: inline-block;
      width: 185px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      .status {
        font-weight: 400;
      }
    }
    .subtitle {
      color: #777;
    }
    .van-checkbox {
      height: 15px;
      // margin: 15px 5px 0 0;
      .van-checkbox__icon .van-icon {
        height: 15px;
        width: 15px;
      }
    }
    .disabled-row {
      background: #fafafb;
      color: #999 !important;
      .custom-title,
      .subtitle {
        color: #999 !important;
      }
      .sub-title_spec {
        color: #999 !important;
      }
    }
  }
  .addHeight .van-list__finished-text {
    height: 120px;
  }
}
</style>
