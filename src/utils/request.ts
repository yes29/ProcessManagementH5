import { buttonStore } from '@/components/Button/src/button-store';
import {
  $msgError,
  getStorage,
  removeStorage,
  setStorage,
  uniPostMessage
} from '@/utils/common';
import axios from 'axios';
import { createPinia } from 'pinia';
createPinia();
// 创建 axios 实例
/* eslint-disable */
const request = axios.create({
  // API 请求的默认前缀
  // baseURL: import.meta.env.VUE_APP_API_BASE_URL as string | undefined,
  withCredentials: true,
  timeout: 60000 // 请求超时时间
});
// 异常拦截处理器
const errorHandler = (res: any) => {
  // loading.close();
  const store = buttonStore();
  if (store) store.showBtnLoading = false;
  const data = res.response && res.response.data;
  if (
    (data.code === 2 || data.code === 3) &&
    res.config.url !== 'api/user/addUserLogs'
  ) {
    removeStorage('userInfo');
    uniPostMessage({
      message: '我要退出!',
      type: 'backLogin'
    });
    // token 过期
    location.href = './login';
  } else if (data.error) {
    // ElMessage.error(data.error[0]);
    $msgError('请求异常: ' + data.error);
  } else if (data.msg) {
    $msgError('请求异常: ' + data.msg);
  } else {
    $msgError('请求异常: ' + data.message);
  }
  return Promise.reject(res);
};

// request interceptor
request.interceptors.request.use((config: any) => {
  const store = buttonStore();
  if (store) store.showBtnLoading = true;

  const token = getStorage('token');
  // 如果 token 存在
  // 让每个请求携带自定义 token 请根据实际情况自行修改
  if (token) {
    config.headers['Authorization'] = 'Bearer ' + token;
  }
  if (config.isBlob) {
    config.responseType = 'blob';
  }

  config.url = 'api' + config.url; // 代理加api
  return config;
}, errorHandler);

// response interceptor
request.interceptors.response.use((res: any) => {
  const store = buttonStore();
  if (store) store.showBtnLoading = false;
  if (res.config.isDirect) return res;
  const data = res.data;
  if (data?.domainUrl || data.data?.domainUrl) {
    setStorage('domainUrl', data.domainUrl || data.data.domainUrl);
    window.domainUrl = data.domainUrl || data.data.domainUrl;
  }
  // loading.close();
  if (data.code == 1) {
    // 登录单独处理
    if (res.config.url == '/api/login' || res.config.url == 'api/login') {
      return Promise.resolve(data);
    }
    $msgError(data.msg);
    return Promise.reject(data);
  }
  return data.data;
}, errorHandler);
// showBtnLoading 开启button加载，需要在button组件加loading=true
export function $post(url: string, params: any) {
  const userInfo = getStorage('userInfo');
  if (userInfo.orgId) {
    params.orgId = userInfo.orgId;
  }
  if (userInfo.orgName) {
    params.orgName = userInfo.orgName;
  }
  if (params.entity) params.entity.orgId = userInfo.orgId;

  return request({
    url: '/' + url,
    method: 'post',
    data: params
  });
}
export function $get(url: string, query: object) {
  return request({
    url: '/' + url,
    method: 'get',
    params: query
  });
}
export function $postDirect(url: string, params: object) {
  return request({
    url: '/' + url,
    isDirect: true,
    method: 'post',
    data: params
  });
}
export function $postBlob(url: string, params?: object) {
  return request({
    url: '/' + url,
    isBlob: true,
    isDirect: true,
    method: 'post',
    data: params
  });
}
