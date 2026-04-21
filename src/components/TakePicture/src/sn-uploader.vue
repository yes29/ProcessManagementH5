<template>
  <div class="sn-uploader">
    <sn-cell :title="props.title" @click="onShowPop">
      <template #right-icon>
        <!-- 弹窗上传图片 -->
        <i class="iconfont icon-jia fs16 c969" v-if="props.imgGroup"></i>
        <!-- 小加图标上传图片 -->
        <span
          class="mr30 c9 fs12 lh_30"
          v-if="props.maxCount && props.editType === 'edit'"
          >只能上传{{ props.maxCount }}张图片</span
        >
      </template>
    </sn-cell>
    <!-- 调用uni摄像机和相册 -->
    <div class="images" v-if="images.length > 0 || props.addFill">
      <div class="img" v-for="(item, i) in images" :key="i">
        <i
          class="clear iconfont icon-shanchu"
          v-if="props.editType === 'edit'"
          @click.stop="handleClear(item)"
        ></i>
        <img
          :src="item.base64 || `data:image/jpg;base64,${item.thumbnailsBase64}`"
          width="100"
          height="100"
          @click="openViewer(i)"
        /><span class="landName" v-if="item.landName">{{ item.landName }}</span>
      </div>
      <template v-if="props.editType === 'edit' && props.addFill">
        <div class="addImg" v-if="!images || images?.length < 9">
          <div class="addFill" name="add-o" @click="handleAddImage">
            <van-icon name="plus" size="28" />
          </div></div
      ></template>
      <!-- 图片预览组件 -->
      <!-- <van-image-preview
        v-model:show="iStore.showImagePreview"
        :start-position="startPosition"
        :images="previewImages"
        :closeable="false"
      >
      </van-image-preview> -->
    </div>
  </div>
</template>

<script lang="ts" setup>
import {
  $popup,
  chooseImage,
  dataURLtoFileFun,
  getStringNames,
  isNull,
  removeItem
} from '@/utils/common';
import { $post } from '@/utils/request';
import { showImagePreview, showToast } from 'vant';
import { PropType, ref } from 'vue';
import { IUpload } from './upload.type';
// import { api as viewerApi } from 'v-viewer';
import ImageGroup from './image-group.vue';
const props = defineProps({
  modelValue: Array as PropType<IUpload[]>,
  maxCount: Number,
  title: String,
  addFill: Boolean, //加号以图片大小的类型展示
  showAdd: {
    type: Boolean,
    default: true
  }, //展示加号
  editType: {
    type: String,
    default: 'edit'
  },
  multiple: {
    type: Boolean,
    default: false
  },
  //对象格式传入图片
  imgGroup: Object
});

// 预览图片数组
const images = ref<IUpload[]>([]);
const temModel = ref(props.modelValue);

const emit = defineEmits(['update:modelValue', 'change']);
initImages(temModel.value || []);
// const iStore = indexStore();
const previewImages = ref<string[]>([]);
// 初始化图片列表
function initImages(list: IUpload[], cover = false) {
  // console.log('list', JSON.stringify(list));
  if (isNull(list)) return;
  // console.log('list', list);
  list.forEach((item: IUpload) => {
    item['data-source'] =
      window.domainUrl + (item.objectName || item.imagePath);
    if (item.thumbnailsBase64) {
      item.base64 = 'data:image/jpg;base64,' + item.thumbnailsBase64;
    }
  });
  if (cover) images.value = list;
  else images.value = [...images.value, ...list];
  // console.log('images', images);
  emit('update:modelValue', images.value);
  emit('change', images.value);
}

// 删除图片
async function handleClear(item: IUpload) {
  if (item.id) {
    // await $postDirect('file/deletes', [item.imageId]); //删除接口
    removeItem(images.value, item, 'id');
    showToast('删除成功');
  } else {
    removeItem(images.value, item, item.path ? 'path' : 'size');
    showToast('删除成功');
  }
}
// 打开图片详情
function openViewer(index: number) {
  previewImages.value = [];
  for (const k of images.value) {
    previewImages.value.push(k['data-source']);
    if (k['data-source'] == 'undefined') {
      setTimeout(() => {
        openViewer(index);
      }, 500);
      return;
    }
  }
  showImagePreview({
    images: previewImages.value,
    startPosition: index,
    closeable: true
  });
  // iStore.showImagePreview = true;
}
// 打开弹窗添加具体图片
function onShowPop() {
  if (props.editType != 'edit' || !props.imgGroup) return;
  $popup(ImageGroup, {
    isBtn: false,
    height: '100%',
    position: 'right',
    dataVo: images.value,
    config: {
      imgGroup: props.imgGroup
    },
    onConfirm: (fileList: IUpload[]) => {
      initImages(sortFileList(fileList) as any, true);
    }
  });
}
// 选择图片
function handleAddImage() {
  chooseImage(9 - images.value.length);
}
window.getImageData = function (stringFile: any) {
  images.value.push(...stringFile);
  // emit('update:modelValue', images.value);
  // emit('change', images.value);
  onSubmit();
};

async function onSubmit() {
  const fromData = new FormData();
  const oldData = [] as any;
  images.value.forEach((item: IUpload, index: number) => {
    const random = Math.floor(Math.random() * 10000);
    // 文件名：file-1-23143.png 1表示imgGroupObj的index，保存的时候用到
    if (!item.id) {
      fromData.append(
        'files',
        dataURLtoFileFun(item.base64, `file-${index}-${random}.png`)
      );
    } else {
      // 存在id的已经上传过了不用再上传；
      oldData.push(item);
    }
  });
  let list = [] as any;
  if (fromData.get('files')) {
    const res = await $post('file/upload', fromData);
    list = res.resultList;
  }
  list = [...oldData, ...list];
  list.forEach((item: IUpload) => {
    // 添加预览字段
    item['data-source'] =
      window.domainUrl + (item.objectName || item.imagePath);
  });
  images.value = list;
  emit('update:modelValue', list);
  emit('change', list);
}
// 根据地块排序
function sortFileList(fileList: IUpload[]) {
  console.log('fileList', fileList);
  // 获取地块排序
  const array1 = getStringNames(props.imgGroup, 'landName')?.split(',') || [];
  // 创建一个映射，将地点名称与对象对应起来
  const map = fileList.reduce((acc: any, obj: any) => {
    if (!acc[obj.landName]) {
      acc[obj.landName] = [obj];
    } else {
      acc[obj.landName].push(obj);
    }
    return acc;
  }, {});
  // 根据第一个数组的顺序获取第二个数组中的对象
  const sortedArray2 = customFlatMap(array1, landName => {
    if (map[landName]) return map[landName];
    else return [];
  });
  return sortedArray2;
}
function customFlatMap<T, U>(
  arr: T[],
  callback: (value: T, index: number, array: T[]) => U[]
): U[] {
  return arr.reduce((acc, current, index, array) => {
    const mapped = callback(current, index, array);
    return acc.concat(mapped);
  }, [] as U[]);
}
</script>

<style lang="scss">
.sn-uploader {
  border-radius: 4px 4px 0 0;
  .iconfont.icon-jia.fs16 {
    padding-left: 100px;
  }
  .add {
    color: #969799;
    font-size: 20px;
    margin-top: 5px;
  }
  .images {
    background: #fff;
    border-radius: 0 0 4px 4px;
    padding: 0 0 6px 15px;
    display: flex;
    flex-wrap: wrap;
    .img {
      width: 55px;
      height: 55px;
      margin: 0 12px 12px 0;
      position: relative;
      border-radius: 4px;
      img {
        width: 55px;
        height: 55px;
        border-radius: 4px;
      }
      .clear {
        position: absolute;
        color: #bdbdbf;
        right: -6px;
        top: -8px;
        &::before {
          position: relative;
          z-index: 2;
        }
        &::after {
          content: '';
          position: absolute;
          display: inline-block;
          width: 8px;
          height: 8px;
          background: #fff;
          left: 2px;
          top: 8px;
          z-index: 1;
        }
      }
      .landName {
        display: block;
        height: 16px;
        background: rgba(0, 0, 0, 0.65);
        border-radius: 3px 0px 0px 0px;
        padding: 0 6px;
        font-size: 12px;
        color: #fff;
        position: absolute;
        bottom: 0;
        right: 0;
      }
    }
  }

  .sn-cell {
    padding: 12px 12px 8px 12px;
    .van-cell__title {
      line-height: 32px;
    }
  }

  .van-cell:after {
    border-bottom: 0;
  }
  .lh_30 {
    line-height: 30px;
  }
  .mr30 {
    margin-right: 30px;
  }
  // 和图片一样大小的添加图标
  .addFill {
    width: 55px;
    height: 55px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f6f7f8;
    border-radius: 4px;
    color: #c8c9cc;
    margin: 0 0 12px 0;
  }
}
</style>
