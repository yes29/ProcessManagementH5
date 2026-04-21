export const selectListProps = {
  modelValue: {
    type: Array,
    default: () => {
      return [];
    }
  },
  sidebarApi: String,
  sidebarParams: {
    type: Object,
    default: () => {
      return {};
    }
  },
  listApi: String,
  listParams: {
    type: Object,
    default: () => {
      return {};
    }
  },
  sidebarBeforeList: {
    type: Function,
    default: (list: any) => {
      return list;
    }
  },
  listBeforeParams: {
    type: Function,
    default: (list: any) => {
      return list;
    }
  },
  disabledFunc: {
    type: Function,
    default: () => {
      return false;
    }
  },
  listBeforeList: {
    type: Function,
    default: (list: any) => {
      return list;
    }
  },
  initListApi: String,
  initListParams: Object, //查询已选数据接口的请求参数
  searchKey: {
    type: String,
    default: 'id'
  }, //右边请求的传参key
  subtitle: Boolean,
  status: Boolean,
  disabledKey: String, //列表禁选key值
  submitClose: Boolean, //提交的时候关闭弹窗
  listBtnText: {
    type: String,
    default: '下一步'
  },
  radio: Boolean, //开启单选（false默认多选）
  searchData: Object, //点击查询到的row数据
  unCheck: {
    //是否显示可选择控件
    type: Boolean,
    default: false
  }
};
