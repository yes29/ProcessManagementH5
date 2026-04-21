<template>
  <div
    class="sn-table"
    :style="{
      width: props.width,
      height: props.height,
      maxHeight: props.maxHeight,
      overflow: 'auto'
    }"
    :class="{
      'sn-table--border': props.border,
      'sn-table--stripe': props.stripe
    }"
  >
    <!-- 表头区域 -->
    <div class="table-header">
      <!-- 多选列 -->
      <span v-if="props.multiple" class="th multiple">
        <van-checkbox v-model="selectAll" @change="handleSelectAll" size="14" />
      </span>
      <!-- 序号列 -->
      <span v-if="props.showIndex" class="th index"></span>
      <!-- 自定义列 -->
      <span
        class="th"
        :style="{
          textAlign: column.align || 'center',
          width: column.width
        }"
        :key="`header-${idx}`"
        v-for="(column, idx) in columns"
      >
        {{ column.label }}
      </span>
    </div>

    <!-- 表格内容区域 -->
    <div class="table-body">
      <!-- 数据行 -->
      <div
        class="table-row"
        v-for="(item, idx) in tableList"
        :key="`row-${idx}`"
        :class="{
          'table-row--striped': stripe && idx % 2 === 1
        }"
      >
        <!-- 多选列 -->
        <span v-if="props.multiple" class="tr multiple">
          <van-checkbox
            v-model="selectedRows"
            :value="item"
            size="14"
            @change="handleRowSelect"
          />
        </span>
        <!-- 序号列 -->
        <span v-if="props.showIndex" class="tr index">{{ idx + 1 }}</span>
        <!-- 自定义列内容 -->
        <span
          class="tr"
          :style="{
            textAlign: column.align || 'center',
            width: column.width,
            fontWeight: column.fontWeight || 'normal',
            color: column.color || 'black',
            fontSize: column.fontSize || '14px'
          }"
          :key="`cell-${colIdx}-${column.prop}`"
          v-for="(column, colIdx) in columns"
        >
          <!-- 支持自定义渲染函数 -->
          <template v-if="column.render">
            {{ column.render(item, column, idx) }}
          </template>
          <template v-else-if="column.slotContent">
            <slot :name="column.slotContent" :row="item"></slot>
          </template>
          <template v-else>
            <span v-if="column.propTow && column.unitTow">
              <!-- 主字段 -->
              <span v-if="item[column.prop]">
                {{ item[column.prop] }}
                {{ item[column.unit] }}
              </span>
              <!-- 备用字段 -->
              <span v-else>
                {{ item[column.propTow] }}
                {{ item[column.unitTow] }}
              </span>
            </span>
            <span v-else>
              {{ getPropValue(item, column) }}
              <span v-if="column.unit && item[column.prop]">
                {{ item[column.unit] }}
              </span>
            </span>
          </template>
        </span>
      </div>

      <!-- 空数据提示 -->
      <div v-if="tableList.length === 0" class="table-empty">暂无数据</div>

      <!-- 合计行 -->
      <div v-if="props.summaryMethod" class="table-summary">
        <span
          class="tr multiple"
          :style="{
            textAlign: 'center',
            width: props.multiple ? '40px' : '0px',
            visibility: props.multiple ? 'visible' : 'hidden'
          }"
        ></span>
        <span
          class="tr index"
          :style="{
            textAlign: 'center',
            width: props.showIndex ? '40px' : '0px',
            visibility: props.showIndex ? 'visible' : 'hidden'
          }"
        ></span>
        <span
          class="tr"
          :style="{
            textAlign: column.align || 'center',
            width: column.width
          }"
          :key="`summary-${colIdx}`"
          v-for="(column, colIdx) in columns"
        >
          {{
            props.summaryMethod({ columns, data: props.tableData, column }) ||
            '-'
          }}
        </span>
      </div>
    </div>

    <!-- 展开/收起按钮 -->
    <div
      v-if="props.tableData.length > SHOW_LIMIT"
      class="expand-btn"
      @click="toggleExpand"
    >
      <span>{{ expandText }}</span>
      <van-icon :name="expand ? 'arrow-up' : 'arrow-down'" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { IColumn } from '@/views/PurchasePlan/purchase.type';
import { computed, ref, watch, watchEffect } from 'vue';
import { JSX } from 'vue/jsx-runtime';

// 扩展列配置类型（如果原有IColumn未定义，可补充）
interface IColumnExt extends IColumn {
  prop: string; // 字段名
  propTow?: string;
  label: string; // 列标题
  slotContent?: string;
  unit?: string;
  unitTow?: string;
  align?: 'left' | 'center' | 'right'; // 对齐方式
  width?: string; // 列宽度
  color?: string;
  fontSize?: string;
  fontWeight?: string;
  render?: (
    row: any,
    column: IColumnExt,
    index: number
  ) => string | JSX.Element; // 自定义渲染
}

// 定义默认展示条数常量
const SHOW_LIMIT = 10;

const props = withDefaults(
  defineProps<{
    tableData: any[]; // 表格数据
    columns: IColumnExt[]; // 表头配置（扩展类型）
    width?: string; // 表格宽度
    height?: string | number; // 表格高度
    maxHeight?: string | number; // 最大高度
    border?: boolean; // 是否显示边框
    stripe?: boolean; // 是否显示斑马纹
    multiple?: boolean; // 是否显示多选框
    showIndex?: boolean; // 是否显示序号
    summaryMethod?: (param: {
      columns: IColumnExt[];
      data: any[];
      column: IColumnExt;
    }) => any; // 合计方法
  }>(),
  {
    tableData: () => [],
    columns: () => [],
    width: '100%',
    border: false,
    stripe: false,
    multiple: false,
    showIndex: false
  }
);

// 响应式数据
const expand = ref(false); // 展开/收起状态
const tableList = ref<any[]>([]); // 展示的表格数据
const selectedRows = ref<any[]>([]); // 选中的行数据
const selectAll = ref(false); // 全选状态

// 展开/收起文本
const expandText = computed(() =>
  expand.value ? '收起' : `展开剩余${props.tableData.length - SHOW_LIMIT}条`
);

// 监听表格数据变化，初始化展示列表
watch(
  () => props.tableData,
  newVal => {
    if (newVal.length <= SHOW_LIMIT) {
      tableList.value = newVal;
      expand.value = false;
    } else {
      tableList.value = newVal.slice(0, SHOW_LIMIT);
    }
    // 重置多选状态
    selectedRows.value = [];
    selectAll.value = false;
  },
  { immediate: true, deep: true }
);

// 监听全选状态
watchEffect(() => {
  if (props.multiple) {
    selectAll.value =
      selectedRows.value.length === tableList.value.length &&
      tableList.value.length > 0;
  }
});

// 获取单元格值
function getPropValue(row: any, column: IColumnExt) {
  if (!row || !column.prop) return '-';
  // 支持嵌套属性，如 'user.name'
  const value = column.prop.split('.').reduce((prev, curr) => {
    return prev?.[curr] ?? '-';
  }, row);
  return value || '-';
}

// 切换展开/收起
function toggleExpand() {
  expand.value = !expand.value;
  tableList.value = expand.value
    ? [...props.tableData]
    : props.tableData.slice(0, SHOW_LIMIT);
  // 切换后重置多选（可选）
  selectedRows.value = [];
}

// 全选逻辑
function handleSelectAll(checked: boolean) {
  selectedRows.value = checked ? [...tableList.value] : [];
}

// 单行选择逻辑
function handleRowSelect() {
  selectAll.value = selectedRows.value.length === tableList.value.length;
}

// 暴露选中行（供父组件获取）
defineExpose({
  selectedRows
});
</script>

<style lang="scss" scoped>
.sn-table {
  box-sizing: border-box;
  background: #fff;
  // border-radius: 8px;
  overflow: hidden;
  // 边框样式
  &--border {
    border: 1px solid #e2e8f0;
    .table-header .th,
    .table-row .tr {
      border-right: 1px solid #e2e8f0;
      &:last-child {
        border-right: none;
      }
    }
  }

  // 斑马纹样式
  &--stripe {
    .table-row--striped {
      background-color: #f8fafc;
    }
  }

  .table-header {
    display: flex;
    padding: 8px 0;
    border-bottom: 1px solid #e2e8f0;
    font-size: 14px;
    color: #505050;
    background: #f3f4f6;
    // font-weight: 500;
    position: sticky;
    top: 0;
    z-index: 10;
    .th {
      // flex: 1;
      padding: 0 8px;
      box-sizing: border-box;
    }
  }

  .table-body {
    .table-row {
      display: flex;
      padding: 12px 0;
      border-bottom: 1px solid #f1f5f9;
      font-size: 14px;
      color: #18181b;
      align-items: center;

      &:last-child {
        border-bottom: none;
      }

      .tr {
        // flex: 1;
        padding: 0 8px;
        box-sizing: border-box;
        word-break: break-all;
      }
    }

    // 合计行样式
    .table-summary {
      display: flex;
      padding: 12px 0;
      font-size: 14px;
      color: #18181b;
      font-weight: 500;
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;

      .tr {
        flex: 1;
        padding: 0 8px;
        box-sizing: border-box;
      }
    }

    // 空数据样式
    .table-empty {
      padding: 40px 0;
      text-align: center;
      color: #94a3b8;
      font-size: 14px;
    }
  }

  // 展开/收起按钮
  .expand-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
    font-size: 14px;
    color: #64748b;
    background: #fff;
    cursor: pointer;
    transition: color 0.2s;

    span {
      margin-right: 4px;
    }

    &:hover {
      color: #4096ff;
    }
  }
  .index {
    width: 7.8%;
    text-align: left;
    padding: 0 0 0 12px !important;
  }
  .multiple {
    width: 40px;
    text-align: center;
  }
}
</style>
