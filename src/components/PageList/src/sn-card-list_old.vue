<template>
  <div class="sn-card-list">
    <sn-cell
      v-if="props.cardConfig.title || props.cardConfig.stringTitle"
      :isTitle="true"
      :isLabel="props.cardConfig.slotLabel"
      :value="
        props.cardConfig.value
          ? getPropValue(props.data, {
              type: props.cardConfig.valueType,
              prop: props.cardConfig.value || ''
            }) +
            ' ' +
            getPropValue(props.data, {
              type: props.cardConfig.subValType,
              prop: props.cardConfig.subValue || ''
            })
          : undefined
      "
    >
      <template #label v-if="props.cardConfig.slotLabel">
        <slot :row="props.data" :name="props.cardConfig.slotLabel"></slot>
      </template>
      <template #right-icon v-if="props.cardConfig.slotStatus">
        <slot :row="props.data" :name="props.cardConfig.slotStatus"></slot>
      </template>
      <template #title>
        <slot
          v-if="props.cardConfig.slotTitle"
          :row="props.data"
          :name="props.cardConfig.slotTitle"
        ></slot>
        <div v-else class="title">
          {{
            props.cardConfig.stringTitle ||
            getPropValue(props.data, {
              prop: props.cardConfig.title || ''
            })
          }}
          <span class="fs12">{{
            props.cardConfig.subTitle
              ? ' ( ' +
                getPropValue(props.data, {
                  type: props.cardConfig.subTiType,
                  prop: props.cardConfig.subTitle || ''
                }) +
                ' ） '
              : ''
          }}</span>
        </div>
      </template>
      <slot name="progress"></slot>
    </sn-cell>

    <!-- 订单信息 -->
    <template v-if="props.cardConfig.info">
      <div class="info">
        <span v-for="(item, index) in props.cardConfig.info" :key="index">
          <span :span="item.spanEl || 5">{{ item.label }}</span>
          <span v-if="item.slotInfo">
            <slot :row="props.data" :name="item.slotInfo"></slot>
          </span>
          <span
            ><span v-if="item.hasColon">：</span
            >{{ getPropValue(props.data, item) || '--' }}</span
          >
          <span v-if="item.unit">
            {{ getPropValue(props.data, { prop: item.unit }) }}</span
          >
        </span>
      </div>
    </template>

    <template v-if="props.cardConfig.progress && data.status === 10">
      <div class="progress-bar">
        <div class="progress-label">{{ props.cardConfig.progress.label }}:</div>

        <div class="progress-wrapper">
          <van-progress
            :percentage="getPropValue(props.data, cardConfig.progress) || 0"
            :stroke-width="cardConfig.progress.strokeWidth || 4"
            :color="cardConfig.progress.color || '#FFA500'"
            :track-color="cardConfig.progress.trackColor || '#E5E5E5'"
            :show-pivot="cardConfig.progress.showPivot"
            :pivot-text="cardConfig.progress.pivotText"
            :text-color="cardConfig.progress.textColor || '#333'"
            :inactive="cardConfig.progress.inactive || false"
          />
          <span class="progress-text">
            {{ getPropValue(props.data, cardConfig.progress) }}%
          </span>
        </div>
      </div>
    </template>

    <!-- <template #progress v-if="cardConfig.progress">
      <slot :row="props.data" :name="cardConfig.progress"></slot>
    </template> -->

    <template v-if="props.cardConfig.tableColumns">
      <!-- <sn-table
        :table-data="props.data.detail || []"
        :columns="props.cardConfig.tableColumns || []"
        :showIndex="true"
      >
      </sn-table> -->
    </template>
  </div>
</template>
<script lang="ts" setup>
import { IColumnm } from '@/utils/common.type';

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {};
    }
  },
  cardConfig: {
    //查看详情
    type: Object,
    default: () => {
      return {};
    }
  }
});

function getPropValue(row: any, columnm: IColumnm) {
  if (!row || !columnm.prop) return '';
  let value = row[columnm.prop || 'a'];
  if (row.materialsNameSum) {
    row.materialsNameSum = row.materialsNameSum.replace(/,/g, '，');
  }
  if (columnm.prop && columnm.prop.indexOf('.') > 0) {
    const keys = columnm.prop.split('.');
    if (keys.length === 2) {
      value = row[keys[0]][keys[1]];
    }
    if (keys.length === 3) {
      value = row[keys[0]][keys[1]][keys[2]];
    }
  }

  switch (columnm.type) {
    case 'status':
      return value === 1 ? '启用' : '停用';
    case 'minute':
      return (value && value.substring(0, 16)) || '';
    case 'date':
      return (value && value.substring(0, 10)) || '';
    case 'price':
      if (value == 0) return value;
      value = Number(value).toFixed(2);
      return value;
    default:
      return value || '';
  }
}
</script>
<style lang="scss" scoped>
.title {
  font-weight: 700;
  font-size: 18px;
  color: #2d2d2d;
  line-height: 26px;
}
.info {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #64748b;
  background-color: #fff;
  padding: 0 16px;
}

.progress-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #fff;
  padding: 16px 15px;
  border-top: 1px solid #dddddd;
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
  font-weight: 500;
  font-size: 14px;
  color: #a3a3a3;
  line-height: 14px;
  flex-shrink: 0;
  white-space: nowrap;
}
</style>
