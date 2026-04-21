<template>
  <div class="sn-remark" :class="isCardReark ? 'card-remark' : ''">
    <div
      v-if="props.remarkType == 'cell' && !remark && props.editType == 'edit'"
      class="remark cp mt10"
      @click="handleRemark()"
    >
      <sn-cell :title="props.title" :value="props.placeholder" edit></sn-cell>
    </div>
    <div
      v-else-if="!remark && props.editType == 'edit'"
      class="remark cp mt10"
      @click="handleRemark()"
    >
      <i class="iconfont icon-bianji c7"></i>
      <span class="ml10 c7">填写备注</span>
    </div>
    <div
      v-else-if="
        (props.editType == 'view' && remark) || props.editType == 'edit'
      "
      class="show-remark"
      @click="handleRemark()"
    >
      <div class="remark-title">
        <span>{{ props.title }}</span>
        <div v-if="props.editType == 'edit'">
          <span class="edit">编辑</span>
          <i class="iconfont icon-bianji c7"></i>
        </div>

        <!-- <img
          class="mt5"
          :src="remarkImg"
          width="16"
          height="16"
          v-if="props.editType == 'edit'"
        /> -->
      </div>
      <div class="content">{{ remark || '- -' }}</div>
    </div>
    <!-- 强调，蓝色背景 -->
    <div
      v-else-if="props.editType == 'emphasize' && remark"
      class="emphasize-remark"
    >
      备注：{{ remark }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { $popup } from '@/utils/common';
import { ref } from 'vue';
import RemarkPopup from './remark-popup.vue';

export interface IRemark {
  remark: string;
}

const props = defineProps({
  modelValue: [String, Number],
  maxlength: {
    type: String,
    default: '200'
  },
  height: {
    type: String,
    default: '100%'
  },
  isCardReark: {
    type: Boolean,
    default: false
  },
  editType: {
    type: String,
    default: 'edit'
  },
  remarkType: String,
  placeholder: {
    type: String,
    default: '请输入（选填）'
  },
  title: {
    type: String,
    default: '备注'
  }
});
const emit = defineEmits(['update:modelValue', 'change']);
const remark = ref(props.modelValue);

// 请填写备注
function handleRemark() {
  if (props.editType !== 'edit') return;
  $popup(RemarkPopup, {
    title: '请填写' + props.title,
    position: 'right',
    dataVo: { remark: remark.value },
    bodyContent: '',
    config: { maxlength: props.maxlength },
    height: props.height,
    // position: 'center',
    isBtn: false,
    closeable: false,
    onConfirm: (item: IRemark) => {
      remark.value = item.remark;
      emit('update:modelValue', remark.value);
      emit('change', remark.value);
    }
  });
}
</script>
<style lang="scss">
.sn-remark {
  .remark {
    margin: 0 auto;
    line-height: 30px;
    display: flex;
    justify-content: center;
  }
  .show-remark {
    background: #fff;
    margin-top: 10px;
    padding: 10px 10px 14px;
    border-radius: 4px;
    color: #1a1a1a;
    width: 100%;
    .remark-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 0px 4px 10px;
      font-weight: 600;
      font-size: 20px;
      .edit {
        color: #c8c9cc;
        font-weight: 400;
        font-size: 16px;
        margin-right: 8px;
      }
      i {
        font-size: 14px;
        font-weight: 400;
        color: #2c2c2c;
      }
    }
    .content {
      display: inline-block;
      padding: 6px 12px;
      background: #f8f9fa;
      border: 1px solid #f3f3f3;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 500;
    }
  }
  .emphasize-remark {
    padding: 12px;
    background: #fff;
    border-radius: 4px;
    border: 1px solid rgba(255, 255, 255, 0.6);
    font-size: 16px;
    // font-weight: 500;
    // color: #ffffff;
  }
}
.card-remark {
  margin: 0;
  .show-remark {
    border: 1px solid #c8cacc;
  }
  .remark-title {
    span {
      color: #777777;
    }
  }
}
</style>
