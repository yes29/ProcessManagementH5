<template>
  <div class="search-list">
    <sn-scroll>
      <div class="searchMsg">
        找到与“{{ props.keyword }}”有关的{{ total }}项农资
      </div>
      <van-list
        v-show="dataList.length"
        v-model:loading="loading"
        :finished="finished"
        finished-text="已经到底了"
        offset="300"
        :immediate-check="false"
        @load="onLoad"
      >
        <div class="short" v-if="props.type === 'short'">
          <div
            v-for="(item, index) in dataList"
            :key="index"
            :class="{
              disable:
                !props.isStockClick &&
                item.materialsStock.predictStockQuantity == 0,
              item: true
            }"
            @click="onClickRow(item)"
          >
            <div>
              <span class="materialsName">{{ item.name }}</span
              ><span
                class="fs12"
                v-if="
                  !props.isStockClick &&
                  item.materialsStock.predictStockQuantity == 0
                "
                >暂无库存</span
              >
            </div>
          </div>
        </div>
        <div class="detail" v-else>
          <div
            class="item"
            :class="
              item.materialsStock.predictStockQuantity ||
              props.isStockClick ||
              props.type == 'detailUnlimit'
                ? ''
                : 'disable'
            "
            v-for="(item, index) in dataList"
            :key="index"
            @click="onClickRow(item)"
          >
            <div class="content">
              <div class="fs16 fw_500">
                <span class="materialsName">{{ item.name }}</span>
              </div>
              <div class="info-row">
                <span>规&nbsp;&nbsp;&nbsp;格:&nbsp;</span>{{ item.spec }}
              </div>
              <div class="info-row">
                <span>库存数:&nbsp;</span
                >{{ item.materialsStock.predictStockQuantity
                }}{{ item.stockUnit }}
              </div>
            </div>
          </div>
        </div>
        <div class="ta_c h80" v-if="dataList && loading && dataList.length > 0">
          <van-loading size="24px" type="spinner" vertical
            >加载中...</van-loading
          >
        </div>
      </van-list>
      <div class="msg" v-if="dataList.length === 0 && !loading">
        <img src="@/assets/img/empty-data.png" width="100" height="100" />
        <div class="cA5A fs12">暂无数据</div>
      </div>
    </sn-scroll>
  </div>
</template>

<script lang="ts" setup>
import { $post } from '@/utils/request';
import { showToast } from 'vant';
import { ref, watch } from 'vue';
import { getStorage } from '../../../../utils/common';
import { IParams } from '@/utils/common.type';
const props = defineProps({
  keyword: String,
  type: String,
  searchParams: Object,
  isStockClick: {
    type: Boolean, //农资无库存是否可点击
    default: false
  }
});
watch(
  () => props.keyword,
  (value: any) => {
    params.query.pageNum = 1;
    params.entity.keyword = value.trim();
    dataList.value = [];
    getDataList();
  }
);
const orgId = getStorage('userInfo').orgId;
const emit = defineEmits(['clickRow']);
const loading = ref(false);
const finished = ref(false);
const dataList = ref([]) as any;
const total = ref('0');
const params = {
  query: {
    pageNum: 1,
    pageSize: 16
  },
  entity: { keyword: '', orgId, ...props.searchParams, status: 1 }
} as IParams;

function onLoad() {
  params.query.pageNum++;
  getDataList();
}

async function getDataList() {
  loading.value = true;
  try {
    // 特殊传参处理
    if (params.entity.dictValList) {
      params.entity.dataParams = {
        ...params.entity.dataParams,
        dictValList: params.entity.dictValList
      };
      delete params.entity.dictValList;
    }
    const data = await $post('materials/page', params);
    loading.value = false;
    let list = [];
    if (data.domainUrl) {
      const vl = data.resultPage || data.resultList || data.resultVO;
      list = vl.rows || vl;
      total.value = vl.total;
    } else {
      if (typeof data == 'string') {
        list = JSON.parse(data);
      } else {
        list = data.rows || data.resultPage || data.records || data;
      }
    }
    list = [...dataList.value, ...list];
    dataList.value = list;
    finished.value =
      parseInt(total.value) > dataList.value.length ? false : true;
  } catch (err) {
    loading.value = false;
  }
}
// 行点击
function onClickRow(item: any) {
  if (
    !props.isStockClick &&
    item?.materialsStock?.stockQuantity === 0 &&
    props.type != 'detailUnlimit'
  )
    return showToast('无库存');
  emit('clickRow', item);
}
</script>

<style lang="scss">
.search-list {
  height: calc(100vh - 57px);
  .sn-scroll {
    height: 100% !important;
    padding: 0;
  }
  .searchMsg {
    font-size: 18px;
    font-weight: 600;
    padding: 20px 0 0 16px;
  }
  .materialsName {
    display: inline-block;
    width: 280px;
    overflow: hidden; //溢出隐藏
    white-space: nowrap; //禁止换行
    text-overflow: ellipsis;
  }
  .short {
    margin-top: 4px;
    .item {
      height: 54px;
      line-height: 54px;
      font-size: 16px;
      div {
        border-bottom: 1px solid #f9f9f9;
        margin: 0 16px;
        display: flex;
        justify-content: space-between;
      }
    }
  }
  .disable {
    background: #fafafb;
    color: #999999;
  }
  .detail {
    margin: 8px 0;
    .item {
      .content {
        padding: 12px 0;
        margin: 0 16px;
        border-bottom: 1px solid #f9f9f9;
        .info-row {
          font-size: 14px;
          color: #969a9d;
          font-weight: 400;
        }
      }
    }
  }
  .item:active {
    background: #f4f5f6;
  }
  .msg {
    text-align: center;
    padding-top: 100px;
  }
}
</style>
