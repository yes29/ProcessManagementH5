import { getStorage } from './common';

const focus = {
  beforeMount(el: any) {
    const dom = el.querySelector('textarea') || el.querySelector('input');
    setTimeout(() => {
      dom.focus();
    });
  }
};

const has = {
  beforeMount(el: any, binding: any) {
    // console.log(getStorage('page_permissions'));
    if (!getStorage('appPermission').includes(binding.value)) {
      el.style = 'display:none';
      setTimeout(() => {
        el.parentNode.removeChild(el);
      });
    }
  }
};

// directives/loading.js
const loading = {
  mounted(el: any, binding: any) {
    // Vue 3 使用 mounted，Vue 2 使用 bind 和 update
    updateLoading(el, binding.value);
  },
  updated(el: any, binding: any) {
    updateLoading(el, binding.value);
  }
};

function updateLoading(el: HTMLElement, loading: boolean) {
  // 查找或创建 loading 遮罩
  let mask = el.querySelector<HTMLElement>('.mobile-loading-mask');
  if (loading) {
    if (!mask) {
      mask = document.createElement('div');
      mask.className = 'mobile-loading-mask';
      mask.innerHTML = `
        <div class="mobile-loading-spinner">
          <div class="spinner"></div>加载中...
        </div>
      `;
      // 确保定位上下文
      el.style.position = el.style.position || 'relative';

      // 核心改动：插入到第一个子元素位置，而不是末尾
      el.insertBefore(mask, el.firstChild);
    }
  } else if (mask) {
    mask.remove();
  }
}

export const directive = (app: any) => {
  app.directive('focus', focus);
  // 按钮权限指令
  app.directive('has', has);
  app.directive('loading', loading);
};
