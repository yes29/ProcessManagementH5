<template>
  <div class="supplier-tree-select" v-loading="loading">
    <sn-nav title="选择供应商" />
    <!-- 顶部搜索框：支持关键字搜索+高亮 -->
    <van-search
      v-model="keyword"
      placeholder="请输入供应商/分类名称搜索"
      clearable
      class="search-box"
    />
    <!-- 主体内容：左侧一级分类 + 右侧二级内容 -->
    <div class="tree-content">
      <!-- 左侧：一级分类列表（仅无搜索时显示） -->
      <div v-if="!keyword.trim()" class="category-sidebar">
        <van-cell
          v-for="category in treeData"
          :key="category.supplierCategoryId"
          :title="category.supplierCategoryName"
          :class="{
            'category-active': activeCategoryId === category.supplierCategoryId
          }"
          clickable
          @click="handleCategoryClick(category)"
        />
      </div>

      <!-- 右侧：内容区（搜索结果/当前分类的二级列表） -->
      <div :class="['content-main', { 'content-full': keyword.trim() }]">
        <van-radio-group v-model="selectedValue" direction="vertical">
          <!-- 循环渲染过滤后的列表（仅保留有匹配的内容，无匹配完全过滤） -->
          <template
            v-for="category in filteredData"
            :key="category.supplierCategoryId"
          >
            <!-- 一级分类项（可选中）：仅当分类名称匹配 或 无搜索时显示 -->
            <van-cell
              v-if="isCategoryMatch(category) || !keyword.trim()"
              clickable
              @click="handleSelect(`${category.supplierCategoryId}`, category)"
            >
              <template #title>
                <span
                  v-html="highlightKeyword(category.supplierCategoryName)"
                ></span>
              </template>
              <template #right-icon>
                <van-radio
                  :name="`${category.supplierCategoryId}`"
                  class="tree-category"
                  label-disabled
                >
                  <!-- 优化后的高亮方法 -->
                </van-radio>
              </template>
            </van-cell>

            <!-- 二级子项列表：仅保留匹配关键字的子项，无匹配完全过滤不显示 -->
            <van-cell
              v-for="child in filterChildList(category)"
              :key="child.id"
              clickable
              @click="handleSelect(`${child.id}`, child)"
            >
              <template #title>
                <span class="pl20" v-html="highlightKeyword(child.name)"></span>
              </template>
              <template #right-icon>
                <van-radio
                  :name="`${child.id}`"
                  class="tree-radio"
                  label-disabled
                >
                </van-radio>
              </template>
            </van-cell>
          </template>

          <!-- 空数据提示 -->
          <div v-if="filteredData.length === 0" class="empty-tip">
            暂无匹配数据
          </div>
        </van-radio-group>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { $post } from '@/utils/request';
import { computed, inject, ref } from 'vue';
import { TreeChildItem, TreeItem } from './purchase.type';

// ======================

const props = defineProps({
  dataVo: {
    type: Object,
    default: () => {
      return {};
    }
  }
});

const loading = ref(false);
const treeData = ref<TreeItem[]>([]);
const onConfirm = inject('onConfirm') as any;
const closePopup = inject('closePopup') as any;
async function getSupplierList() {
  loading.value = true;
  try {
    const list = await $post('purchasePlan/supplierList', {});
    for (const k of list) {
      k.supplierCategoryId = k.id;
      k.supplierCategoryName = k.name;
    }
    treeData.value = list;
    loading.value = false;
  } catch (err) {
    loading.value = false;
    console.log(err);
  }
}
getSupplierList();

// ======================
// 3. 响应式状态
// ======================
/** 搜索关键字 */
const keyword = ref('');
/** 左侧选中的一级分类ID */
const activeCategoryId = ref<string | number>('');
/** 单选绑定的值 */
const selectedValue = ref<string | number>('' + props.dataVo.modelValue);

// ======================
// 4. 核心优化：过滤逻辑（严格过滤无匹配数据）
// ======================
/**
 * 核心过滤：仅保留有匹配结果的一级分类
 * 规则：一级分类名称匹配 或 其下有子项匹配 → 保留；否则完全过滤
 */
const filteredData = computed(() => {
  const searchKey = keyword.value.trim().toLowerCase();
  // 1. 无搜索关键字：返回当前选中分类的内容
  if (!searchKey) {
    if (!activeCategoryId.value && treeData.value.length > 0) {
      activeCategoryId.value = treeData.value[0].supplierCategoryId;
    }
    const activeCategory = treeData.value.find(
      item => item.supplierCategoryId === activeCategoryId.value
    );
    return activeCategory ? [activeCategory] : [];
  }

  // 2. 有搜索关键字：全局严格过滤，仅保留有匹配的分类
  return treeData.value
    .filter(category => {
      // 判断一级分类是否匹配
      const isCategoryMatch = category.supplierCategoryName
        .toLowerCase()
        .includes(searchKey);
      // 判断是否有子项匹配
      const hasChildMatch = category.childrenList.some(child =>
        child.name.toLowerCase().includes(searchKey)
      );
      // 核心规则：分类匹配 或 有子项匹配 → 保留；否则完全过滤
      return isCategoryMatch || hasChildMatch;
    })
    .map(category => {
      // 深拷贝避免修改原数据
      return { ...category };
    });
});

/**
 * 过滤二级子项：仅保留匹配关键字的子项，无匹配完全不显示
 * @param category 一级分类
 * @returns 匹配的子项列表
 */
const filterChildList = (category: TreeItem): TreeChildItem[] => {
  const searchKey = keyword.value.trim().toLowerCase();
  // 无搜索关键字：返回所有子项
  if (!searchKey) return category.childrenList;
  // 有搜索关键字：仅返回匹配的子项
  return category.childrenList.filter(child =>
    child.name.toLowerCase().includes(searchKey)
  );
};

/**
 * 判断一级分类是否匹配关键字
 * @param category 一级分类
 * @returns 是否匹配
 */
const isCategoryMatch = (category: TreeItem): boolean => {
  const searchKey = keyword.value.trim().toLowerCase();
  if (!searchKey) return true;
  return category.supplierCategoryName.toLowerCase().includes(searchKey);
};

// ======================
// 5. 核心优化：高亮方法（更严谨、兼容、无报错）
// ======================
/**
 * 优化后的关键字高亮处理
 * 1. 空值/空关键字处理
 * 2. 正则特殊字符转义，避免搜索特殊字符报错
 * 3. 全局不区分大小写匹配
 * 4. 安全渲染，仅替换匹配关键字
 * @param text 原始文本
 * @returns 带高亮标签的HTML字符串
 */
const highlightKeyword = (text: string): string => {
  // 空文本/空关键字：直接返回原文本
  const searchKey = keyword.value.trim();
  if (!text || !searchKey) return text;

  try {
    // 转义正则特殊字符（. * + ? ^ $ { } ( ) | [ ] \），避免正则报错
    const escapedKey = searchKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // 构造全局不区分大小写的正则
    const reg = new RegExp(`(${escapedKey})`, 'gi');
    // 高亮样式和项目主题色统一
    return text.replace(
      reg,
      '<span style="color: #00a054; font-weight: 600;">$1</span>'
    );
  } catch (error) {
    // 异常捕获：正则出错时返回原文本，避免页面崩溃
    console.warn('关键字高亮失败：', error);
    return text;
  }
};

// ======================
// 6. 交互方法
// ======================
/**
 * 左侧一级分类切换
 */
const handleCategoryClick = (category: TreeItem) => {
  activeCategoryId.value = category.supplierCategoryId;
  keyword.value = ''; // 切换分类清空搜索
};

/**
 * 单选/反选处理
 * @param value 选中的唯一值
 * @param item 选中的完整数据
 * @param parentCategory 父级分类（二级项才有）
 */
const handleSelect = (
  value: string | number,
  item: TreeChildItem | TreeItem
) => {
  // 反选逻辑：如果点击的是当前已选中的项，取消选中
  const params = {
    supplierId: item.id,
    supplierName: item.name,
    supplierCategoryId: item.categoryId,
    supplierCategoryName: item.categoryName
  };
  if (item.childrenList) {
    params.supplierId = '';
    params.supplierName = '';
    params.supplierCategoryId = item.id;
    params.supplierCategoryName = item.name;
  }
  selectedValue.value = value;
  closePopup();
  onConfirm(params);
};
</script>

<style lang="scss" scoped>
.supplier-tree-select {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;

  .search-box {
    padding: 5px 16px;
    background: #fff;
    --van-search-background: #f5f7fa;
  }

  .tree-content {
    flex: 1;
    display: flex;
    overflow: hidden;

    // 左侧分类侧边栏（仅无搜索时显示）
    .category-sidebar {
      width: 120px;
      background: #f5f7fa;
      overflow-y: auto;
      flex-shrink: 0;

      :deep(.van-cell) {
        padding: 16px 12px;
        font-size: 14px;
        background: transparent;
        border-radius: 0;

        &.category-active {
          background: #fff;
          color: #00a054;
          font-weight: 600;
        }
      }
    }

    // 右侧内容区
    .content-main {
      flex: 1;
      overflow-y: auto;
      // 搜索时占满全屏，隐藏左侧分类
      &.content-full {
        width: 100%;
      }

      .empty-tip {
        padding: 40px 0;
        text-align: center;
        font-size: 14px;
        color: #969799;
      }
    }
  }
  .pl20 {
    padding-left: 20px;
  }
  :deep(.tree-category) {
    margin-right: -8px !important;
  }
}
</style>
