import router from '@/router';
import { getStorage } from '@/utils/common';
import { $post } from '@/utils/request';

import { defineStore } from 'pinia';
import { showToast } from 'vant';
export const navStore = defineStore('navStore', {
  state: () => {
    return {
      draftsApi: '' as string,
      draftsList: [] as any,
      draftsListTotal: 0 as number,
      allocateMainForm: {} as any, //调出数据存储
      lossMainForm: {} as any, //报损数据存储
      beforeDraftsParams: (arg: object) => {
        return arg;
      }
    };
  },
  getters: {},
  actions: {
    async getListData() {
      if (!this.draftsApi) return;
      let params = {
        query: {
          pageNum: 1,
          pageSize: 50
        },
        entity: { status: 0, orgId: getStorage('userInfo').orgId }
      } as any;
      params = this.beforeDraftsParams(params);
      // 获取全部
      const res = await $post(this.draftsApi, params);
      this.draftsList = res.rows || res.data;
      this.draftsListTotal = res.total || this.draftsList.length;
    },
    async onRemove(id: string) {
      await $post(this.draftsApi.replace('/page', '') + '/remove', {
        id
      });
      this.getListData();
      showToast('删除成功');
    },
    async onEditAllocate(item: any) {
      this.allocateMainForm = {};
      this.allocateMainForm.id = item.id;
      this.allocateMainForm.inOrgId = item.inOrder.orgId;
      this.allocateMainForm.inOrgName = item.inOrder.orgName;
      this.allocateMainForm.workDate = item.workDate;
      this.allocateMainForm.details = item.details;
      router.push({
        path: 'allocate-form',
        query: { type: 'edit' }
      });
    },
    // 请求参数前置
    setBeforeDraftsParams(arg: any) {
      this.beforeDraftsParams = arg;
    }
  }
});
