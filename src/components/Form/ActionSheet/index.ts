import { createVNode, render } from 'vue';
import SnActionSheet from './src/sn-action-sheet.vue';

export { SnActionSheet };
export const actionSheet = (params?: any) => {
  const tid = 'uid_' + (Math.random() * 1000000).toFixed(0);
  const props = {
    ...params,
    tid: tid
  };
  const node = document.createElement('div');
  node.id = props.tid;
  /* eslint-disable */
  const appEle = document.getElementById(params.id || 'app') as any;
  appEle.appendChild(node);
  let instance = createVNode(SnActionSheet, props);
  const vm = window.vm as any;
  instance.appContext = vm._context;
  // 使用render方法渲染组件
  render(instance, node);
};
