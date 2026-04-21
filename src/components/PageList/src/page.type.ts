import { ISearchConfig } from '@/utils/common.type';
import { ActionSheetAction } from 'vant/lib/action-sheet';
import { PropType } from 'vue';

export const listPageProps = {
  navTitle: String,
  apiCode: String,
  searchKey: String,
  searchPagePlaceholder: String,
  defaultTabActive: String, //tab默认选中
  searchReadStatus: Number, //已读未读筛选,传状态值
  workType: String, //工作类型，用于已读未读接口替换
  onClickRow: Function,
  searchPlaceholder: {
    type: String,
    default: '搜索'
  },
  apiPage: {
    // api 页面
    type: String,
    default: 'page'
  },
  type: {
    type: String,
    default: 'cardList'
  },
  showNav: {
    type: Boolean,
    default: true
  },
  leftArrow: {
    type: Boolean,
    default: true
  },
  more: Boolean,
  draftsApi: {
    //nav 草稿的接口
    type: String,
    default: ''
  },
  draftsAction: Object,
  showTab: {
    type: Boolean,
    default: true
  },
  checkBoxToRight: {
    type: Boolean,
    default: true
  },
  tabOptions: {
    type: Object,
    default: () => {
      return [
        { title: '进行中', key: 'status', value: 0 },
        { title: '已完成', key: 'status', value: 1 }
      ];
    }
  },
  selectActions: {
    type: Array as PropType<ActionSheetAction[]>,
    default: () => {
      return [];
    }
  },
  params: {
    type: Object,
    default: () => {
      return {};
    }
  },
  isUniAppTab: {
    type: String,
    default: true
  },
  // columns: {
  //   //卡片列表的key
  //   type: Object,
  //   default: () => {
  //     return {};
  //   }
  // },
  detailPath: String, // 详情路径显示
  isSelectFooter: Boolean,
  searchConfig: Object as PropType<ISearchConfig>,
  btnText: String,
  btnSum: Number,
  sumRemark: String,
  cardConfig: {
    type: Object,
    default: () => {
      return {};
    }
  },
  // showDetail: {
  //   //查看详情
  //   type: Boolean,
  //   default: false
  // },
  beforeDvancedSearch: {
    type: Function,
    default: (params: any) => {
      return params;
    }
  },
  beforeList: {
    type: Function,
    default: (list: any) => {
      return list;
    }
  },
  beforeDraftsParams: {
    type: Function,
    default: (params: object) => {
      return params;
    }
  },
  beforeParams: {
    type: Function,
    default: (params: object) => {
      return params;
    }
  },
  beforeRouterquery: {
    type: Function,
    default: (params: object) => {
      return params;
    }
  },
  beforeUrlQuery: {
    // 如果产生数据拼接
    type: Function,
    default: (apiPage: object) => {
      return apiPage;
    }
  },
  beforeUrlDelete: {
    // 如果产生数据拼接
    type: Function,
    default: (url: string) => {
      return url;
    }
  },
  beforeDelete: {
    // 如果产生数据拼接
    type: Function,
    default: (row: object, params: object) => {
      return params;
    }
  },
  showSearch: {
    type: Boolean,
    default: false
  },
};
