<template>
  <sn-page class="image-group" :title="props.config.title || '添加图片'">
    <div
      class="item"
      v-for="(item, index) of props.config.imgGroup"
      :key="index"
    >
      <div class="top">
        <span class="name">{{ item.landName }}</span>
        <span class="total">{{ imgGroupObj[index]?.length || 0 }}/3</span>
      </div>
      <div class="img" v-for="(item, i) in imgGroupObj[index]" :key="i">
        <i
          class="clear iconfont icon-shanchu"
          @click="handleClear(item, index)"
        ></i>
        <img
          :src="item.base64 || `data:image/jpg;base64,${item.thumbnailsBase64}`"
          width="100"
          height="100"
          @click="openViewer(imgGroupObj[index], i)"
        />
      </div>
      <div
        class="addImg"
        v-if="!imgGroupObj[index] || imgGroupObj[index]?.length < 3"
      >
        <div class="addFill" name="add-o" @click="clickUpload(index)">
          <van-icon name="plus" size="28" />
        </div>
      </div>
    </div>
    <!-- 图片预览组件 -->
    <!-- <van-image-preview
      teleport="#app"
      v-if="previewImages"
      v-model:show="iStore.showImagePreview"
      :start-position="startPosition"
      :images="previewImages"
      :closeable="false"
    >
    </van-image-preview> -->
  </sn-page>
  <sn-button
    :loading="true"
    bottomFixed
    :btnText="props.config.submitText || '保存'"
    @click="onSubmit"
  ></sn-button>
</template>

<script lang="ts" setup>
import {
  addImgWatermark,
  arrayHashmap,
  chooseImage,
  dataURLtoFileFun,
  getStorage,
  removeItem,
  setStorage
} from '@/utils/common';
import { $post } from '@/utils/request';
import { showConfirmDialog, showImagePreview, showToast } from 'vant';
import { inject, ref } from 'vue';
import { IUpload } from './upload.type';

const onConfirm = inject('onConfirm') as any;
const closePopup = inject('closePopup') as any;
const previewImages = ref<string[]>([]);
const props = defineProps({
  dataVo: {
    type: Object,
    default: () => {
      return {};
    }
  },
  config: {
    type: Object,
    default: () => {
      return {};
    }
  }
});
// 存储图片对象
const imgGroupObj = ref<IUpload[][]>([]);
const arr = arrayHashmap(props.dataVo, 'landId');
for (const k of arr) {
  let i = 0;
  for (const j of props.config.imgGroup) {
    if (k[0].landId == j.landId) {
      imgGroupObj.value[i] = k;
    } else if (j.landId == '') {
      imgGroupObj.value[i] = k;
    }
    i++;
  }
}
function onChooseImage(index: number) {
  const count = 3 - (imgGroupObj.value[index]?.length || 0);
  chooseImage(count, index);
}
window.getImageData = function (stringFile: any, index: number) {
  for (const k of stringFile) {
    // 添加预览字段
    if (k.path.indexOf('camera') > -1) {
      addImgWatermark(k.base64, (base64: string) => {
        k['data-source'] = base64;
        k.base64 = k['data-source'];
      });
    } else {
      k['data-source'] = k.base64;
    }
  }
  imgGroupObj.value[index] = imgGroupObj.value[index]
    ? [...imgGroupObj.value[index], ...stringFile]
    : stringFile;
  // imgGroupObj.value = Object.assign({}, imgGroupObj.value);
};
// 删除图片
async function handleClear(item: IUpload, index: number) {
  if (item.id) {
    // await $postDirect('file/deletes', [item.imageId]); //删除接口
    removeItem(imgGroupObj.value[index], item, 'id');
    showToast('删除成功');
  } else {
    removeItem(imgGroupObj.value[index], item, item.path ? 'path' : 'size');
    showToast('删除成功');
  }
}
function clickUpload(index: number) {
  const cameraAlbum = getStorage('camera_album');
  if (cameraAlbum == 1) {
    return onChooseImage(index);
  }
  showConfirmDialog({
    message:
      '我们需要调用您的相机/相册权限，以便支持您能正常上传汇田间照片，请确认授权?'
  }).then(() => {
    setStorage('camera_album', '1');
    onChooseImage(index);
  });
}
// 打开图片详情
function openViewer(fileList: IUpload[], index: number) {
  previewImages.value = [];
  for (const k of fileList) {
    previewImages.value.push(k['data-source']);
  }
  showImagePreview({
    images: previewImages.value,
    startPosition: index,
    closeable: true
  });
  // startPosition.value = index;
  // iStore.showImagePreview = true;
}
async function onSubmit() {
  const fromData = new FormData();
  const oldData = [] as any;
  imgGroupObj.value.forEach((item: object[], index: number) => {
    item.forEach((v: any) => {
      const random = Math.floor(Math.random() * 10000);
      // 文件名：file-1-23143.png 1表示imgGroupObj的index，保存的时候用到
      if (!v.id) {
        fromData.append(
          'files',
          dataURLtoFileFun(v.base64, `file-${index}-${random}.png`)
        );
      } else {
        // 存在id的已经上传过了不用再上传；
        oldData.push(v);
      }
    });
  });
  let list = [] as any;
  if (fromData.get('files')) {
    const res = await $post('file/upload', fromData);
    list = res.resultList;
    for (const k of list) {
      const index = k.originName?.split('-')[1];
      k.landName = props.config.imgGroup[index].landName;
      k.landId = props.config.imgGroup[index].landId;
    }
  }
  list = [...oldData, ...list];
  list.forEach((item: IUpload) => {
    // 添加预览字段
    item['data-source'] =
      window.domainUrl + (item.objectName || item.imagePath);
  });
  // if (props.config.title == '上传田面照片' && list.length < 1) {
  //   return showToast('请添加照片');
  // }
  closePopup();
  onConfirm(list);
}
</script>

<style lang="scss">
.image-group {
  background: #f4f5f6;
  .item {
    background: #fff;
    padding: 16px;
    margin-top: 12px;
    .top {
      display: flex;
      justify-content: space-between;
      .name {
        font-size: 20px;
        font-weight: 600;
        margin-bottom: 10px;
      }
      .total {
        color: #a5a7ad;
      }
    }
    .img {
      position: relative;
      display: inline-block;
      width: 105px;
      height: 105px;
      margin-right: 12px;
      &:nth-last-child(1) {
        margin-right: 0px;
      }
      img {
        border-radius: 4px;
      }
    }
    .addImg {
      vertical-align: top;
      display: inline-block;
    }
    .clear {
      position: absolute;
      color: #bdbdbf;
      background: #fff;
      border-radius: 100%;
      right: 0px;
      top: -8px;
      padding-left: 1px;
      height: 26px;
      width: 24px;
      font-size: 20px;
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
  }
  .addFill {
    height: 101px;
    width: 101px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f6f7f8;
    border-radius: 4px;
    color: #c8c9cc;
  }
}
</style>
