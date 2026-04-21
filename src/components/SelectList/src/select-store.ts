import { $post } from '@/utils/request';
import { defineStore } from 'pinia';
export const selectStore = defineStore('selectStore', {
  state: () => {
    return {
      sidebarApi: '', //左侧分类api
      sidebarData: [] as any, //左侧分类数据
      // materialTypeList: [] as any, //顶部分类数据
      sidebarParams: {}, //左侧分类请求参数
      listApi: '', //右侧内容区域api
      listData: [] as any, //右侧内容区域数据
      listParams: {}, //右侧内容区域请求参数
      searchKey: 'id', //右边请求的传参key
      searchValue: '', //右边请求的传参value
      checked: [] as any, //右侧选择的id数组
      checkedObj: new Map([]), //右侧选择的对象详情数组
      badgeObj: new Map([]) as any, //Map格式存储badge方便初始化
      sidebarActive: 0, //sidebar当前选择的index
      listTopLoading: false, // 右侧列表上面 loading
      listBottomLoading: false, // 右侧列表下面 loading
      listFinished: false, // 右侧列表加载完成设置
      total: 0, // 当前列表总数据
      pageLoading: false, //页面loading

      //左侧分类请求完数据再处理事件
      sidebarBeforeList: (arg: any) => {
        return arg;
      },
      listBeforeParams: (arg: any) => {
        return arg;
      },
      listBeforeList: (arg: any) => {
        return arg;
      },
      query: {
        // 右侧内容区域请求参数
        pageNum: 1,
        pageSize: 10
      },
      entity: {} as any,
      // 表格传进来的方法
      beforeParams: (arg: object, params: object) => {
        return params;
      },
      beforeUrlDelete: (url: string) => {
        return url;
      }
    };
  },
  getters: {},
  actions: {
    async getSidebarData(value: string) {
      if (!this.sidebarApi) return;
      this.pageLoading = true;
      let res = await $post(this.sidebarApi, this.sidebarParams);
      // console.log('res', res);
      if (typeof res == 'string') {
        res = JSON.parse(res);
      }
      this.pageLoading = false;
      if (res == 'null') res = '[]';
      this.sidebarData = this.sidebarBeforeList(res);
      setTimeout(() => {
        this.sidebarData.forEach((item: any, i: number) => {
          // 默认badge为0
          this.sidebarData[i].badge = this.badgeObj.has(String(item.id))
            ? this.badgeObj.get(String(item.id))
            : 0;
        });
      }, 500);
      if (!this.sidebarData.length) return (this.listData = []);
      this.searchValue = value || this.sidebarData[this.sidebarActive].id; //默认搜第一行的数据
      //处理sidebarData数据 初始化badge
      this.getListData('init');
    },
    //请求列表数据封装
    async getListData(type = '', id = '') {
      if (id) this.searchValue = id;
      if (!this.listApi) return;
      //type==init重置listData
      if (type == 'init') {
        this.listData = [];
        this.query.pageNum = 1;
        this.listTopLoading = true;
      } else {
        this.query.pageNum += 1;
      }
      const params = this.listBeforeParams({
        query: { ...this.query },
        entity: {
          ...this.listParams,
          ...this.entity,
          [this.searchKey]: id || this.searchValue
        }
      });
      try {
        this.listBottomLoading = true;
        const data = await $post(this.listApi, params);
        if (type == 'init') {
          this.listData = [];
        }
        this.listTopLoading = false;
        let listData = [];
        if (data.domainUrl) {
          const list = data.resultPage || data.resultList || data.resultVO;
          this.total = parseInt(list.total || list.details.length);
          listData = list.rows || list;
        } else {
          if (typeof data == 'string') {
            listData = JSON.parse(data);
          } else {
            listData = data.rows || data.resultPage || data.records || data;
          }
          this.total = parseInt(data.total);
        }
        // 往原数组后追加数据
        this.listData.push(...this.listBeforeList(listData));
        this.listBottomLoading = false;
        // 设置列表加载listFinished
        this.listFinished = this.total <= this.listData.length ? true : false;
      } catch (error) {
        this.listTopLoading = false;
      }
    },
    // 请求参数前置
    // setBeforeParams(arg: any) {
    //   this.beforeParams = arg;
    // },
    // setParams(arg: object) {
    //   this.params = arg;
    // },
    // setBeforeDelete(arg: any) {
    //   this.beforeDelete = arg;
    // },
    // setBeforeUrlDelete(arg: any) {
    //   this.beforeUrlDelete = arg;
    // },
    // 清空数据
    clearData() {
      this.sidebarData = [];
      this.listData = [];
    },
    // 列表再处理方案
    setSidebarBeforeList(arg: any) {
      this.sidebarBeforeList = arg;
    },
    // 请求参数前置
    setListBeforeParams(arg: any) {
      this.listBeforeParams = arg;
    },
    setListBeforeList(arg: any) {
      this.listBeforeList = arg;
    }
  }
});
