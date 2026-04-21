import { dialog } from '@/components/Dialog';
import { actionSheet } from '@/components/Form/ActionSheet';
import { calendar } from '@/components/Form/Calendar';
// import { pageStore } from '@/components/PageList/src/page-store';

import { popup } from '@/components/Popup';
import router from '@/router';
import * as CryptoJS from 'crypto-js';
import { showSuccessToast, showToast } from 'vant';
import { LocationQueryRaw } from 'vue-router';

/**
 *弹窗公共方法
 */
export const $popup = popup;
export const $dialog = dialog;
export const $calendar = calendar;
export const $actionSheet = actionSheet;
export const $router = coverPage;

/**
 *屏幕宽高
 */
export const clientWidth = document.body.clientWidth;
export const clientHeight =
  document.documentElement.clientHeight || document.body.clientHeight;
/**
 *错误提示
 */
export function $msgError(msg: string) {
  showToast(msg);
}

/**
 *成功提示
 */
export function $msgSuccess(msg: string) {
  showSuccessToast(msg);
}

/**
 *成功提示
 */
export function lastStep(msg?: string, isRefreshTable?: boolean) {
  if (!msg) {
    msg = '保存成功';
  }
  if (isRefreshTable) {
    // const store = pageStore(); // 状态
    // store.getListData('init');
  }
  showSuccessToast(msg);
  setTimeout(() => {
    window.history.go(-1);
  }, 2000);
}

/**
 * 睡眠函数
 */
export async function sleep(time: number): Promise<void> {
  await new Promise(resolve => {
    setTimeout(() => resolve, time);
  });
}

/**
 *模板变量，主题色
 */

export const themeVars = {
  buttonPrimaryBackground: '#07B589',
  buttonPrimaryBorderColor: '#07B589',
  dialogConfirmButtonTextColor: '#07B589',
  radioCheckedIconColor: '#07B589',
  tabsBottomBarColor: '##B589',
  tabTextColor: '#83858C',
  checkboxCheckedIconColor: '#07B589'
};

/**
 *保存处理
 */
export const setStorage = (key: string, params: object | string) => {
  try {
    if (typeof params === 'object') {
      return localStorage.setItem('sn_pmh_' + key, JSON.stringify(params));
    } else {
      return localStorage.setItem('sn_pmh_' + key, params);
    }
  } catch (e) {
    return null;
  }
};

/**
 *获取H5存储
 */
export const getStorage = (key: string) => {
  const target = localStorage.getItem('sn_pmh_' + key) || '';
  try {
    return JSON.parse(target);
  } catch (e) {
    return target;
  }
};

// 下载文本流文件 data:文件流数据
export const downloadBlobFile = function (data: any, fileName: any) {
  const dataBlob = new Blob([data]);
  const url = window.URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.style.display = 'none';
  link.href = url;
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  setTimeout(function () {
    document.body.removeChild(link);
  }, 500);
};

/**
 *加密处理
 */
export const encryption = (params: any) => {
  // eslint-disable-next-line prefer-const
  let { data, type, param, key } = params;
  const result = JSON.parse(JSON.stringify(data));
  if (type === 'Base64') {
    param.forEach((ele: any) => {
      result[ele] = btoa(result[ele]);
    });
  } else {
    param.forEach((ele: any) => {
      const data = result[ele];
      key = CryptoJS.enc.Latin1.parse(key);
      const iv = key;
      // 加密
      const encrypted = CryptoJS.AES.encrypt(data, key, {
        iv: iv,
        mode: CryptoJS.mode.CFB,
        padding: CryptoJS.pad.NoPadding
      });
      result[ele] = encrypted.toString();
    });
  }
  return result;
};

/**
 *获取H5存储
 */
export const removeStorage = (key: string) => {
  window.localStorage.removeItem('sn_' + key);
};

// 保存小数位
export function toFixed(num: number, decimal?: number) {
  if (!decimal) {
    decimal = 2;
  }
  num = Number(num);
  if (isNaN(num)) {
    num = 0;
  }
  const power = Math.pow(10, decimal);
  let temp = Math.round(num * power);
  temp = temp / power;
  return temp;
}

// 页面操作完后需要返回到安卓页面，传递的方法：type：pass通过 | reject驳回 | submit提交 | remove删除
export function coverPage(path: string, params?: LocationQueryRaw) {
  if (window.mineInterface) {
    window.mineInterface.coverPage(path);
  } else {
    router.push({
      path: '/' + path,
      query: params || {}
    });
  }
}

// 去重
export function unique(arr: any[], key?: string) {
  if (!key) {
    key = 'id';
  }
  const result = [];
  const obj = {} as any;
  for (let i = 0; i < arr.length; i++) {
    if (!arr[i]) continue;
    const str: string = arr[i][key];
    if (!obj[str]) {
      result.push(arr[i]);
      obj[str] = true;
    }
  }
  return result;
}

// 获取数据ids
export const getArraryIds = (list: string[], key: string) => {
  if (list.length < 1) return '';
  const arr: string[] = [];
  list.forEach(item => {
    arr.push(item[(key as any) || 'id']);
  });
  return arr;
};

// 删除数组一行
export const removeItem = (
  list: any,
  item: any,
  key?: string,
  isRetain?: number
) => {
  if (list && list.length <= isRetain) {
    return $msgError(`至少保留 ${isRetain} 条数据!`);
  }
  if (!key) {
    key = 'id';
  }
  list.forEach((k: any, index: number) => {
    if (
      (item[key] && item[key] === k[key]) ||
      (item.random && item.random === k.random)
    ) {
      list.splice(index, 1);
    }
  });
  return list;
};

// 获取数组names，逗号分隔离
export const getStringNames = function (arr: any, key?: string) {
  if (!arr) return;
  if (arr.length < 1) return '';
  let names = '';
  arr.forEach((item: any, index: number) => {
    if (index === 0) {
      names = item[key || 'name'];
    } else {
      names += ',' + item[key || 'name'];
    }
  });
  return names;
};

// 获取数组ids，逗号分隔离
export const getStringIds = function (arr: any, key?: string) {
  if (arr.length < 1) return '';
  let names = '';
  arr.forEach((item: any, index: number) => {
    if (index === 0) {
      names = item[key || 'id'];
    } else {
      names += ',' + item[key || 'id'];
    }
  });
  return names;
};

/**
 *是否为空判断
 */
export const isNull = (arg: any) => {
  return arg === null || arg === undefined || arg === '';
};
/**
 *数组长度是否为0
 */
export const isLengthZero = (list: any) => {
  return !isNull(list) && list.length === 0;
};
// 表单序列化
export const serialize = (data: any) => {
  const list: string[] = [];
  Object.keys(data).forEach(ele => {
    list.push(`${ele}=${data[ele]}`);
  });
  return list.join('&');
};
export const getObjType = (obj: any) => {
  const toString = Object.prototype.toString;
  const map: any = {
    '[object Boolean]': 'boolean',
    '[object Number]': 'number',
    '[object String]': 'string',
    '[object Function]': 'function',
    '[object Array]': 'array',
    '[object Date]': 'date',
    '[object RegExp]': 'regExp',
    '[object Undefined]': 'undefined',
    '[object Null]': 'null',
    '[object Object]': 'object'
  };
  if (obj instanceof Element) {
    return 'element';
  }
  return map[toString.call(obj)];
};

// 将base64转换为文件，dataurl为base64字符串，filename为文件名（必须带后缀名，如.jpg,.png）
export function dataURLtoFileFun(dataurl: string, filename: string) {
  const arr: any = dataurl.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
}
// 转换key
export function transformKey(list: any, key?: string) {
  const obj = {} as any;
  for (const k of list) {
    obj[k[key || 'id']] = k;
  }
  return obj;
}
// 转换key 返回数组，将key相同的值组合返回新的数组对象
export function transformKeyArray(list: any, key?: string) {
  const result = {} as any;
  list.forEach((obj: any) => {
    const id = obj[key || 'id'];
    if (!result[id]) {
      result[id] = [];
    }
    result[id].push(obj);
  });
  return result;
}
/**
 * 对象深拷贝
 */

export const deepClone = (data: any) => {
  const type = getObjType(data);
  let obj: any;
  if (type === 'array') {
    obj = [];
  } else if (type === 'object') {
    obj = {};
  } else {
    // 不再具有下一层次
    return data;
  }
  if (type === 'array') {
    for (let i = 0, len = data.length; i < len; i++) {
      obj.push(deepClone(data[i]));
    }
  } else if (type === 'object') {
    for (const key in data) {
      obj[key] = deepClone(data[key]);
    }
  }
  return obj;
};

// 获取url上的参数
export function getUrlParams(tempUrl?: any) {
  let url = decodeURIComponent(window.location.href);
  if (tempUrl) {
    url = decodeURIComponent(tempUrl);
  }
  const params = url.substr(url.indexOf('?') + 1);
  const param = params.split('&');
  const parameterMap: any = {};
  for (let i = 0; i < param.length; i++) {
    const current = param[i].split('=');

    // 转成key=value对像
    const key = current[0];
    let value = current[1];
    if (!value) value = '';
    parameterMap[key] = value;
  }
  return parameterMap;
}
// 升序排序
export function sortAscBy(arr: any, key?: any) {
  return arr.sort((x: any, y: any) => {
    return x[key || 'sortOrder'] - y[key || 'sortOrder'];
  });
}
// 必填验证设置
export function required(msg: string) {
  return [
    {
      required: true,
      message: msg + '必填项',
      trigger: ['blur', 'change']
    }
  ];
}
// 数字转大写
export function chineseNumber(n: any) {
  if (!n) return '';
  const fraction = ['角', '分'];
  const digit = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
  const unit = [
    ['元', '万', '亿'],
    ['', '拾', '佰', '仟']
  ];
  const head = n < 0 ? '负' : '';
  n = Math.abs(n);
  let s = '';
  for (let i = 0; i < fraction.length; i++) {
    s += (
      digit[Math.floor(n * 10 * Math.pow(10, i)) % 10] + fraction[i]
    ).replace(/零./, '');
  }
  s = s || '整';
  n = Math.floor(n);
  for (let i = 0; i < unit[0].length && n > 0; i++) {
    let p = '';
    for (let j = 0; j < unit[1].length && n > 0; j++) {
      p = digit[n % 10] + unit[1][j] + p;
      n = Math.floor(n / 10);
    }
    s = p.replace(/(零.)*零$/, '').replace(/^$/, '零') + unit[0][i] + s;
  }
  return (
    head +
    s
      .replace(/(零.)*零元/, '元')
      .replace(/(零.)+/g, '零')
      .replace(/^整$/, '零元整')
  );
}
// 获取数字index
export function getListIndex(list: any, row: any) {
  let indexValue = 0;
  list.forEach((item: any, index: number) => {
    if (item.id === row.id) {
      indexValue = index;
    }
  });
  return indexValue;
}

// 日期补0
export function dateReplenishZero(date: string) {
  const arr = date.split('-');
  let i = 0;
  for (const k of arr) {
    if (k.length == 1 || k.length == 10) {
      arr[i] = `0${k}`;
    }
    i++;
  }
  return arr.join('-');
}

// 将base64转换为file
export function dataURLtoFile(dataurl: string, filename: string) {
  // 获取到base64编码
  const arr = dataurl.split(',');
  // 将base64编码转为字符串
  const bstr = window.atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n); // 创建初始化为0的，包含length个元素的无符号整型数组
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, {
    type: 'image/jpeg'
  });
}

// 调用uniapp的选择图片api  count:图片数量 默认0，index在image-group用到，默认0
export function chooseImage(count = 0, index = 0) {
  sendMessageToParent({
    data: {
      type: 'chooseImage',
      count,
      index
    }
  });
}
// 统一的消息发送函数
export function sendMessageToParent(data: object) {
  // 检查是否在 uni-app 环境
  if (typeof window.uni !== 'undefined' && window.uni.postMessage) {
    // App 端：使用 uni.postMessage
    window.uni.postMessage(data);
  } else {
    // H5 端：使用标准 postMessage
    window.uni.postMessage(data);
  }
}

// 校验数组某字段是否不能为空
export function verifyArray(arr: any, key: string, label: string) {
  if (!arr) return;
  let i = 1;
  for (const k of arr) {
    if (k[key] == '') {
      showToast(`第${i}项${label}不能为空`);
      return false;
    }
    i++;
  }
  return true;
}

// vivo手机提交的日期格式是 12-22-2022 需要转换
export function inspectDate(date: string) {
  const dateArr = date.split(' ');
  const time = dateArr[1] || false;
  const dateArr2 = dateArr[0].split('-');
  if (dateArr2[2].length > dateArr2[0].length) {
    if (dateArr2[0].length == 1) dateArr2[0] = '0' + dateArr2[0];
    date = `${dateArr2[2]}-${dateArr2[0]}-${dateArr2[1]}`;
  } else date = dateArr[0];
  date = time ? date + ' ' + time : date;
  return date;
}
// 获取列表数据处理
export function getPropValue(row: any, columnm: any) {
  let value = row[columnm.prop || ''];
  switch (columnm.type) {
    case 'status':
      return value === 1 ? '启用' : '停用';
    case 'minute':
      return (value && value.substring(0, 16)) || '';
    case 'date':
      return (value && value.substring(0, 10)) || '';
    case 'price':
      if (value == 0) return value;
      value = Number(value).toFixed(2);
      return value;
    default:
      return value;
  }
}

// 定义防抖函数（后执行）
let customTimer: any;
export function deBounce<T>(fn: T, delay: number): () => void {
  // eslint-disable-next-line no-undef
  return function (): void {
    // eslint-disable-next-line prefer-rest-params
    const args: any[] = Array.prototype.map.call(arguments, val => val);
    if (customTimer) {
      clearTimeout(customTimer);
    }
    customTimer = setTimeout(
      () => {
        // eslint-disable-next-line prefer-spread
        typeof fn === 'function' && fn.apply(null, args);
        clearTimeout(customTimer);
      },
      delay > 0 ? delay : 100
    );
  };
}
// 先执行
let isFirstTime = true;
export function deBounceFirst<T>(fn: T, delay: number): () => void {
  return function (): void {
    if (isFirstTime) {
      isFirstTime = false;
      typeof fn === 'function' && fn();
      setTimeout(
        () => {
          isFirstTime = true;
        },
        delay > 0 ? delay : 1000
      );
    }
  };
}
// ABC排序
export function letterSort(data: any) {
  // console.log('data', data);
  //使用reverse反转排序条件，否则第二次的结果会影响第一次
  data.sort(compare('name', 'asc'));
  function compare(key: string, order: string) {
    return function (m: any, n: any) {
      //遇到字母转成ascii码判断，如果是字符串可以截取首字母再转ascii再排序
      const value1 = typeof m[key] == 'number' ? m[key] : m[key].charCodeAt();
      const value2 = typeof n[key] == 'number' ? n[key] : n[key].charCodeAt();
      if (order === 'desc') return value2 - value1;
      else return value1 - value2;
    };
  }
  // console.log('data368', data);
  return data;
}
// 先字母，后数字排序
export function sortAlphaNum(a: any, b: any) {
  const reA = /[^a-zA-Z]/g;
  const reN = /[^0-9]/g;
  const aA = a.name.replace(reA, '');
  const bA = b.name.replace(reA, '');
  if (aA === bA) {
    const aN = parseInt(a.name.replace(reN, ''), 10);
    const bN = parseInt(b.name.replace(reN, ''), 10);
    return aN === bN ? 0 : aN > bN ? 1 : -1;
  } else {
    return aA > bA ? 1 : -1;
  }
}

export function arrayHashmap(Array: any, key: string) {
  key = key || 'id';
  const map = new Map();
  for (const v of Array) {
    if (map.has(v[key])) {
      map.set(v[key], [...map.get(v[key]), v]);
    } else {
      map.set(v[key], [v]);
    }
  }
  return map.values();
}

export function handlePageListData(data: any) {
  let list = [];
  let total = 0;
  if (data.domainUrl) {
    window.domainUrl = data.domainUrl;
    const page = data.resultPage || data.resultList || data.resultVO;
    list = page.rows || page;
    total = parseInt(page.total || page.details.length);
  } else {
    if (typeof data == 'string') {
      list = JSON.parse(data);
    } else {
      list = data.rows || data.resultPage || data.records || data;
    }
    total = parseInt(data.total);
  }
  return { list: list, total: total };
}

// 兼容安卓，不兼容ios
export function getBase64Image(src: string) {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = function () {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, img.width, img.height);
      const dataURL = canvas.toDataURL('image/jpeg');
      resolve(dataURL);
    };
  });
}
// 图片base64转为线上地址
export function base64ToUrl(base64String: string) {
  // 将 Base64 字符串转换为 Blob 对象
  const byteCharacters = atob(base64String.split(',')[1]);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: 'image/png' });

  // 创建 URL 对象
  const imageUrl = URL.createObjectURL(blob);
  return imageUrl;
}

export function showTab() {
  sendMessageToParent({
    data: {
      message: '显示tab标签!',
      type: 'showTab'
    }
  });
}
export function hideTab() {
  sendMessageToParent({
    data: {
      message: '隐藏tab标签!',
      type: 'hideTab'
    }
  });
}
export function uniPostMessage(data: object) {
  sendMessageToParent({ data: data });
}

export function addImgWatermark(base64: string, callBack: any) {
  // 创建一个Image对象并设置其src为Base64编码的图像数据
  const img = new Image();
  img.src = base64;
  // 当图像加载完成后，将其绘制到canvas上，并添加日期水印
  img.onload = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d') || null;
    if (!ctx) return;
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0, img.width, img.height);
    // 添加日期水印
    ctx.font = '72px Arial'; // 设置字体大小和字体类型
    // ctx.fillStyle = 'rgb(255, 255, 255)'; // 设置颜色和透明度
    ctx.fillStyle = 'rgb(255, 0, 0)'; // 设置颜色和透明度
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1; // 月份是从0开始的，所以我们需要加1
    const date = now.getDate();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    // 格式化日期和时间
    const formattedDate = `${year}.${month < 10 ? '0' + month : month}.${
      date < 10 ? '0' + date : date
    } ${hours < 10 ? '0' + hours : hours}:${
      minutes < 10 ? '0' + minutes : minutes
    }`;
    ctx.fillText(formattedDate, img.width - 660, img.height - 88); // 设置水印文本和位置

    // 将带有水印的canvas转换回图像数据（Base64编码）
    callBack(canvas.toDataURL());
  };
}

// 将对象数组平铺
export function flattenObjectArrayFromObject(obj: any) {
  return Object.keys(obj).map(key => obj[key]);
}

export function formatArrayToObject(arr, key) {
  const obj = {};
  for (let i = 0; i < arr.length; ++i) {
    if (arr[i][key] !== undefined) obj[arr[i][key]] = arr[i];
  }
  return obj;
}
/**
 * 通用列表过滤方法：根据过滤条件对象精准匹配列表数据
 * @param listData - 原始列表数据（数组）
 * @param filters - 过滤条件对象（如 { status: "", channelIds: "2037802279590002689" }）
 * @returns 过滤后的列表数据
 */
export const filterListByConditions = <T extends Record<string, any>>(
  listData: T[],
  filters: Record<string, any>
): T[] => {
  // 1. 提取有效过滤条件：跳过空字符串、null、undefined
  const validFilters = Object.entries(filters).filter(([_, value]) => {
    return value !== '' && value !== null && value !== undefined;
  });

  // 2. 如果没有有效条件，直接返回原列表
  if (validFilters.length === 0) {
    return [...listData];
  }

  // 3. 执行过滤：检查每个列表项是否满足所有有效条件
  return listData.filter(item => {
    return validFilters.every(([filterKey, filterValue]) => {
      const itemValue = item[filterKey];

      // 场景1：过滤值是数组（多选场景）
      if (Array.isArray(filterValue)) {
        // 支持列表项值是单值或数组
        if (Array.isArray(itemValue)) {
          return itemValue.some(val => filterValue.includes(val));
        }
        return filterValue.includes(itemValue);
      }

      // 场景2：过滤值是单值（单选/精准匹配场景）
      // 兼容字符串、数字、布尔值等类型的严格相等
      return itemValue === filterValue;
    });
  });
};
/**
 * 逗号分隔ID字符串反查列表数据
 * @param listData - 原始列表数据（数组）
 * @param idsStr - 逗号分隔的ID字符串（如 "2042482299252002817,2042483432095764482"）
 * @param idField - 列表项中对应的ID字段名（默认 'personId'，可自定义为 'id'/'channelId' 等）
 * @returns 匹配的列表数据
 */
export const findListByIdsStr = <T extends Record<string, any>>(
  listData: T[],
  idsStr: string,
  idField: keyof T = 'id'
): T[] => {
  // 1. 空值校验：如果ID字符串为空，直接返回空数组
  if (!idsStr || typeof idsStr !== 'string') {
    return [];
  }

  // 2. 处理ID字符串：分割 → 去空格 → 过滤空值
  const targetIds = idsStr
    .split(',')
    .map(id => id.trim())
    .filter(id => id !== '');

  // 3. 如果没有有效ID，返回空数组
  if (targetIds.length === 0) {
    return [];
  }

  // 4. 执行反查：匹配列表项的ID字段
  return listData.filter(item => {
    const itemId = item[idField];

    // 场景1：列表项的ID是数组（多选场景，如 item.personIds = ['id1', 'id2']）
    if (Array.isArray(itemId)) {
      return itemId.some(id => targetIds.includes(String(id)));
    }

    // 场景2：列表项的ID是单值（单选场景，如 item.personId = 'id1'）
    // 统一转字符串比较，兼容数字/字符串类型的ID
    return targetIds.includes(String(itemId));
  });
};
