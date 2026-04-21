import {
  hideTab,
  sendMessageToParent,
  setStorage,
  showTab
} from '@/utils/common';
import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
// 静态路由页面
export const allowRouter = [
  {
    name: 'Login',
    path: '/login',
    component: () => import('@/views/Login/user-login.vue')
  },
  // 首页
  {
    name: 'HomePage',
    path: '/home-page',
    component: () => import('@/views/HomePage/home-page.vue')
  },
  {
    name: 'NotFind',
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/HomePage/home-page.vue'),
    alias: '/home-page', // 别名
    hideMenu: true
  },
  // 工作台
  {
    name: 'Workbench',
    path: '/workbench',
    component: () => import('@/views/Workbench/workbench.vue')
  },
  // 个人中心
  {
    name: 'PersonalCenter',
    path: '/personal-center',
    component: () => import('@/views/PersonalCenter/personal-center.vue')
  },
  {
    name: 'PurchasePlan',
    path: '/purchase-plan',
    component: () => import('@/views/PurchasePlan/purchase-plan.vue')
  },
  {
    name: 'UpdatePurchasePlan',
    path: '/update-purchase-plan',
    component: () => import('@/views/PurchasePlan/update-purchase-plan.vue')
  },
  {
    name: 'DetailPurchasePlan',
    path: '/detail-purchase-plan',
    component: () => import('@/views/PurchasePlan/detail-purchase-plan.vue')
  },
  {
    name: 'PurchaseTask',
    path: '/purchase-task',
    component: () => import('@/views/PurchaseTask/purchase-task.vue')
  },
  {
    name: 'SelectMaterials',
    path: '/select-materials',
    component: () => import('@/views/PurchaseTask/select-materials.vue')
  },
  {
    name:'PurchaseBuy',
    path:'/purchase-buy',
    component: () => import('@/views/PurchaseTask/purchase-buy.vue')
  }
];
const router = createRouter({
  history: createWebHistory(), // createWebHistory
  routes: allowRouter as RouteRecordRaw[]
});
router.beforeEach((to, from, next) => {
  if (from.name) {
    to.meta.prevName = from.name;
  }
  // 路由跳转 通知app加载

  sendMessageToParent({
    data: {
      type: 'pageLoading'
    }
  });
  if (from.meta.keepAlive) {
    const $content = document.querySelector('.sn-scroll'); // 列表的外层容器
    const scrollTop = $content ? $content.scrollTop : 0;
    setStorage('page_scroll_top', scrollTop.toString());
  }
  const path = to.fullPath.split('?')[0]; //截取？前的字符串，避免有些链接带
  if (path === '/PurchasePlan') {
    showTab();
  } else {
    hideTab();
  }
  next();
});
router.afterEach(() => {
  sendMessageToParent({
    data: {
      type: 'loadingSuccess'
    }
  });
});
export default router;
