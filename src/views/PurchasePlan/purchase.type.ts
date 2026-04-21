export interface IPurchaseSelect {
  dateType: number; // 预到货时间类型 (1:今日, 2:明天, 3:后天, 4:近七日)
  status: number[]; // 采购计划状态
}
export interface IColumn {
  prop: string;
  label: string;
  width?: string | number;
  minWidth?: number;
  align?: 'left' | 'center' | 'right';
}
/** 二级子项类型 */
export interface TreeChildItem {
  id: string | number;
  name: string;
  [key: string]: any; // 支持扩展其他字段
}

/** 一级分类类型 */
export interface TreeItem {
  supplierCategoryId: string | number;
  supplierCategoryName: string;
  childrenList: TreeChildItem[];
  [key: string]: any; // 支持扩展其他字段
}

export interface IPlanDetail {
  orgId: string | number;
  orgName: string;
  material: any; // 可根据实际类型调整，比如 string 或 IMaterial
  materialName: string;
  materialId: string | number;
  materialSpec: string;
  weightUnit: string;
  quantityUnit: string;
  supplier: any; // 可根据实际类型调整
  supplierId: string | number;
  supplierName: string;
  supplierCategoryId: string;
  supplierCategoryName: string;
  supplierCategory: any; // 对应你代码中的 item.supplierCategorys
  quantity: number;
  weight: number;
  price: number;
  priceType: string | number;
  isFixed: boolean;
  priceTotal: number;
  personIds: string; // 逗号分隔的ID字符串，如 "id1,id2"
  personNames: string;
}
