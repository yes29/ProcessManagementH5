import { selectStore } from './select-store';
export const handleSearch = function (value: any) {
  const store = selectStore(); // select状态管理
  const key = value.ancestors.split(',')[2];
  // 三级
  if (store.materialTypeList.length) {
    // 定位到对应顶部农资分类的类别里
    // 刷新sidebarList
    store.sidebarParams = { dictVal: value.dictVal || '' };
    store.getSidebarData(key);
  } else {
    // 二级
    store.getListData('init', key);
  }
  setTimeout(() => {
    // 定位到对应sidebar的类别里
    store.sidebarActive = store.sidebarData.findIndex(
      (item: any) => item.id == key
    );
  }, 200);
  // 未勾选则添加数据到store
  if (!store.checkedObj.has(value.id)) {
    store.checked.push(value.id);
    store.checkedObj.set(value.id, value);
    //农资取的是ancestors的第二个id(分类id)与sidebarList关联
    store.badgeObj.has(key)
      ? store.badgeObj.set(key, store.badgeObj.get(key) + 1)
      : store.badgeObj.set(key, 1);
    //  顶部农资分类badge+1
    if (store.materialTypeList.length) {
      // store.materialTypeList[value.dictVal - 1].badge += 1;
      for (const k of store.materialTypeList) {
        if (value.ancestors.includes(k.id)) k.badge += 1;
      }
      const flag = store.badgeObj.has(value.dictVal);
      store.badgeObj.set(
        value.dictVal,
        flag ? store.badgeObj.get(value.dictVal) + 1 : 1
      );
    }
  }
};
