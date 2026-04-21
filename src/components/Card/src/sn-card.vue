<template>
  <div class="sn-card">
    <div class="header" v-if="props.title">
      <div class="title nowrap">
        {{ props.title }} <slot name="title" :row="props.dataVo"></slot>
      </div>
      <div class="status"><slot name="status" :row="props.dataVo"></slot></div>
    </div>
    <div class="content">
      <van-row
        class="card-info-row"
        gutter="8"
        v-for="(item, index) in props.columns"
        :key="index"
      >
        <!-- 制单人：占11列，保证左右间距均匀 -->
        <van-col :span="item.leftSpan || 12">
          <div class="info-item nowrap">
            <span class="label">{{ item.label }}：</span>
            <span class="value">{{ props.dataVo[item.propValue] || '-' }}</span>
          </div>
        </van-col>
        <!-- 制单日期：占13列，剩余空间自适应 -->
        <van-col :span="item.rightSpan || 12" v-if="item.rightLabel">
          <div class="info-item nowrap">
            <span class="label">{{ item.rightLabel }}：</span>
            <span class="value"
              >{{ props.dataVo[item.rightPropValue] || '-' }}
              <slot name="rightPropValue"></slot
            ></span>
          </div>
        </van-col>
      </van-row>
      <slot></slot>
    </div>
  </div>
</template>
<script lang="ts" setup>
const props = defineProps({
  title: String,
  statusSlot: String,
  statusName: String,
  columns: Array as any,
  dataVo: {
    type: Object,
    default: () => ({})
  }
});
</script>
<style lang="scss" scoped>
.sn-card {
  background: #fff;
  margin: 10px;
  border-radius: 8px;
  padding-bottom: 0.1px;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.7);
  padding: 15px 10px 8px 10px;
  .header {
    position: relative;
  }
  .title {
    font-size: 16px;
    font-weight: 600;
    color: #505050;
    line-height: 28px;
    width: 288px;
  }
  .status {
    position: absolute;
    top: 10px;
    right: 0;
  }
}
</style>
