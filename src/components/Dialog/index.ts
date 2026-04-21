import { createVNode, render } from 'vue';
import SnDialog from './src/sn-dialog.vue';
import SnToast from './src/sn-toast.vue';
const dialog = (body: any, params?: object) => {
  const tid = 'uid_' + (Math.random() * 1000000).toFixed(0);
  const props = {
    ...params,
    tid: tid,
    body: body
  };
  const node = document.createElement('div');
  node.id = props.tid;
  /* eslint-disable */
  const appEle = document.getElementById('app') as any;
  appEle.appendChild(node);
  let instance = createVNode(SnDialog, props);
  const vm = window.vm as any;
  instance.appContext = vm._context;
  // 使用render方法渲染组件
  render(instance, node);
};
export { dialog, SnToast };
