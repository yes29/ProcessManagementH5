<template>
  <div class="progress-bar">
    <div class="progress-label">{{ props.label }}:</div>
    <!-- 进度条组件 -->
    <div class="progress-wrapper">
      <van-progress
        :percentage="props.percentage"
        :stroke-width="props.strokeWidth || 4"
        :color="props.color || '#FFA500'"
        :track-color="props.trackColor || '#E5E5E5'"
        :show-pivot="props.showPivot"
      />
      <span class="progress-text"> {{ props.percentage }}% </span>
    </div>
  </div>
</template>
<script lang="ts" setup>
const props = defineProps({
  label: {
    type: String,
    default: '进度'
  },
  percentage: {
    type: Number,
    default: 0
  },
  strokeWidth: {
    type: Number,
    default: 14
  },
  color: {
    type: String,
    default: '#07B589'
  },
  trackColor: {
    type: String,
    default: '#F1F1F1'
  },
  showPivot: {
    type: Boolean,
    default: false
  }
});
</script>
<style lang="scss" scoped>
.progress-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #fff;
  padding: 16px 15px;
  // border-top: 1px solid #dddddd;
}

.progress-label {
  flex-shrink: 0;
  white-space: nowrap;
  font-weight: 500;
  font-size: 14px;
  color: #2d2d2d;
  line-height: 14px;
}

.progress-wrapper {
  width: 210px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
}
.progress-wrapper .van-progress {
  min-width: 210px;
  max-width: 210px;
}
.progress-text {
  margin-left: 10px;
  font-weight: 500;
  font-size: 14px;
  color: #08b670;
  line-height: 14px;
  flex-shrink: 0;
  white-space: nowrap;
}
</style>
