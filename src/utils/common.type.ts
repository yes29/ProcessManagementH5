// 用户 /user/page
export interface IUser {
  username: string;
  userType: number;
  userSuperiors: Array<any[]>;
  userId: string;
  updateTime: string;
  roleList: Array<IRoleList>;
  phone: string;
  orgUsers: any;
  name: string;
  lockFlag: number;
  createTime: string;
}

export interface IRoleList {
  id: string;
  code: string;
  flag: boolean;
  name: string;
}
// 人员 /personnel/page

//基地下拉选择返回的数据
export interface ISelect {
  id?: string;
  check?: boolean;
  type?: string;
  key?: any;
  value: string;
  name?: any;
  label?: string;
  subname?: string;
  modalValue?: string;
  columns?: any;
}

export interface IColumnm {
  key?: string;
  prop?: string;
  value?: string;
  type?: string;
  title?: string;
  multiple?: boolean;
  showKey?: string;
  showValue?: string;
  dictCode?: string | undefined;
  params?: object;
  nameKey?: string;
  valueKey?: string;
  apiCode?: string;
  dictList?: any;
  label?: string;
  icon?: string;
  describe?: string;
  required?: boolean;
  placeholder?: string;
  beforeList?: any;
  form?: any;
  rangeList?: any;
}
export interface ISearchConfig {
  type: string;
  maxWidth?: string;
  leftLabel?: string;
  height?: string;
  placeholder?: string;
  apiPage?: string;
  entity?: any;
  columns?: any;
  noFiltrate?: boolean;
  searchKey?: string;
  dateOption: any;
  searchNavTitle?: string;
}
export interface IRouterQuery {
  id?: string;
  status?: string;
  bizCode?: string;
  approval?: string;
  editType?: string;
  flowParam?: any;
  createId?: string;
  chargeByMe?: string;
  isRead?: boolean;
  readFlag?: number;
}
