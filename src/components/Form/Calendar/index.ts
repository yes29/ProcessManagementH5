import { createVNode, render } from 'vue';
import SnCalendar from './src/sn-calendar.vue';
import SnCircleCalendar from './src/sn-circle-calendar.vue';
export { SnCalendar, SnCircleCalendar };
export const calendar = (params?: object) => {
  const tid = 'uid_' + (Math.random() * 1000000).toFixed(0);
  const props = {
    ...params,
    tid: tid
  };
  const node = document.createElement('div');
  node.id = props.tid;
  /* eslint-disable */
  const appEle = document.getElementById('app') as any;
  appEle.appendChild(node);
  let instance = createVNode(SnCalendar, props);
  const vm = window.vm as any;
  instance.appContext = vm._context;
  // 使用render方法渲染组件
  render(instance, node);
};
