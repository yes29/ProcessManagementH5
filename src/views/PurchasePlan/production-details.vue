<template>
  <div class="purchase-detail">
    <!-- 头部标题 + 收起/展开按钮 -->
    <van-row justify="space-between" class="detail-header">
      <van-col>
        <span class="header-title fw_600 c1A1">实采明细</span>
      </van-col>
      <van-col>
        <div class="collapse-btn c969" @click="toggleCollapse">
          <span>{{ isCollapsed ? '展开' : '收起' }}</span>
          <van-icon :name="isCollapsed ? 'arrow-down' : 'arrow-up'" size="16" />
        </div>
      </van-col>
    </van-row>

    <!-- 明细内容区域（收起时隐藏） -->
    <div v-show="!isCollapsed" class="detail-card">
      <!-- 第一行：采购员 + 供应商 -->
      <van-row gutter="20" class="detail-row">
        <van-col span="12">
          <div class="detail-item">
            <span class="item-label c969">采购员：</span>
            <span class="item-value c1A1 fw_500">{{
              detailData.purchaser
            }}</span>
          </div>
        </van-col>
        <van-col span="12">
          <div class="detail-item">
            <span class="item-label c969">供应商：</span>
            <span class="item-value c1A1 fw_500">{{
              detailData.supplier
            }}</span>
          </div>
        </van-col>
      </van-row>

      <!-- 第二行：实采 + 单价 -->
      <van-row gutter="20" class="detail-row">
        <van-col span="12">
          <div class="detail-item">
            <span class="item-label c969">实采：</span>
            <span class="item-value c1A1 fw_500">{{
              detailData.actualQuantity
            }}</span>
          </div>
        </van-col>
        <van-col span="12">
          <div class="detail-item">
            <span class="item-label c969">单价：</span>
            <span class="item-value c1A1 fw_500">{{
              detailData.unitPrice
            }}</span>
          </div>
        </van-col>
      </van-row>

      <!-- 第三行：验收 + 定价 -->
      <van-row gutter="20" class="detail-row">
        <van-col span="12">
          <div class="detail-item">
            <span class="item-label c969">验收：</span>
            <span class="item-value c1A1 fw_500">{{
              detailData.acceptStatus
            }}</span>
          </div>
        </van-col>
        <van-col span="12">
          <div class="detail-item">
            <span class="item-label c969">定价：</span>
            <span class="item-value c1A1 fw_500">{{
              detailData.priceStatus
            }}</span>
          </div>
        </van-col>
      </van-row>
      <!-- 查看采购备注按钮 -->
      <div class="remark-btn" @click="showRemarkPopup = true">查看采购备注</div>
    </div>

    <!-- 采购备注弹窗 -->
    <van-popup
      v-model:show="showRemarkPopup"
      position="bottom"
      round
      :style="{ width: '100%', padding: '20px' }"
    >
      <div class="remark-popup">
        <div class="popup-header">
          <span class="popup-title fw_600">采购备注</span>
          <van-icon name="cross" size="20" @click="showRemarkPopup = false" />
        </div>
        <div class="popup-content">
          {{ detailData.remark || '暂无采购备注' }}
        </div>
        <van-button
          type="primary"
          block
          round
          class="popup-close-btn"
          @click="showRemarkPopup = false"
        >
          关闭
        </van-button>
      </div>
    </van-popup>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

// 实采明细数据类型定义

// 组件入参
const props = withDefaults(
  defineProps<{
    detailData: any; // 明细数据
    defaultCollapsed?: boolean; // 默认是否收起
  }>(),
  {
    defaultCollapsed: false // 默认展开
  }
);

// 响应式状态
const isCollapsed = ref(props.defaultCollapsed); // 收起/展开状态
const showRemarkPopup = ref(false); // 备注弹窗显示状态

// 切换收起/展开
const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value;
};
</script>

<style lang="scss" scoped>
.purchase-detail {
  background: #fff;
  border-radius: 5px;
  // 头部样式
  .detail-header {
    color: #505050;
    margin: 16px 0 10px 0;
    .header-title {
      font-size: 16px;
    }
    .collapse-btn {
      display: flex;
      align-items: center;
      font-size: 14px;
      color: #a3a3a3;
      cursor: pointer;
      span {
        margin-right: 4px;
      }
    }
  }
  // 明细卡片
  .detail-card {
    background: #f5f7fa;
    border-radius: 12px;
    padding: 15px 12px;
    margin-bottom: 12px;
  }

  // 明细行
  .detail-row {
    margin-bottom: 18px;
    &:last-of-type {
      margin-bottom: 24px;
    }
    .detail-item {
      font-size: 14px;
      line-height: 15px;
      .item-label {
        color: #a3a3a3;
        margin-right: 4px;
      }
    }
  }

  // 备注按钮
  .remark-btn {
    display: inline-block;
    font-size: 14px;
    color: #019a72; // 对应你之前的c00a绿色
    border-bottom: 1px solid #019a72;
    cursor: pointer;
    line-height: 1.5;
  }
}

// 备注弹窗样式
.remark-popup {
  .popup-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;

    .popup-title {
      font-size: 18px;
    }
  }

  .popup-content {
    min-height: 100px;
    font-size: 16px;
    color: #323233;
    line-height: 1.6;
    margin-bottom: 24px;
  }

  .popup-close-btn {
    height: 44px;
    --van-button-primary-background: #00a054;
    --van-button-primary-border-color: #00a054;
  }
}
</style>
