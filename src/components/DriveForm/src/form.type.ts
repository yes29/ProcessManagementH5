export const formProps = {
  columns: {
    // 表格列表接口
    type: Array as any,
    default: () => {
      return [];
    }
  },
  editType: {
    type: String,
    default: 'edit'
  },
  labelWidth: {
    type: String,
    default: '120px'
  },
  modelKey: {
    type: String,
    default: 'id'
  },
  btnText: {
    type: String,
    default: '保存'
  },
  footerSlot: {
    type: Boolean,
    default: false
  },
  isFooter: {
    type: Boolean,
    default: true
  },
  afaterView: {
    type: Function,
    default: (vo: any) => {
      return vo;
    }
  },
  title: String,
  dataVo: Object as any,
  apiCode: String,
  apiAdd: String,
  apiUpdate: String,
  initForm: Object,
  builtIn: Object,
  handleConfirm: Function,
  beforeSubmit: Function,
  resetApi: Function,
  msg: String
};
export const formItemProps = {
  editType: {
    type: String,
    default: 'edit'
  },
  modelKey: {
    type: String,
    default: 'id'
  },
  item: {
    type: Object,
    default: () => {
      return {};
    }
  }
};
