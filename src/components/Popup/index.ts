import { createVNode, render } from 'vue';
import SnPopup from './src/sn-popup.vue';
// import SnPopupHeader from './src/sn-popup-header.vue';
// import { IHTMLElement } from '@/utils/common.type';
export const popup = (body: object, params?: any) => {
  const tid =
    'uid_' + (params.uid ? params.uid : (Math.random() * 1000000).toFixed(0));
  const props = {
    ...params,
    tid: tid,
    body: body
  };
  const node = document.createElement('div');
  node.id = props.tid;
  // node.style.height = clientHeight + 'px';
  // node.className = 'sn-popup-uid';
  // node.style.zIndex = String(popup_index);
  // zIndex++;
  /* eslint-disable */
  const appEle = document.getElementById(params.id || 'app') as any;
  appEle.appendChild(node);
  let instance = createVNode(SnPopup, props);
  const vm = window.vm as any;
  instance.appContext = vm._context;
  // 使用render方法渲染组件
  render(instance, node);
  // const parentNode = node.parentNode as any;
  // parentNode.removeChild(node);
};
