import '@/assets/iconfont/iconfont.css';
import 'amfe-flexible';
import { createPinia } from 'pinia';
import 'vant/es/toast/style';
import { createApp } from 'vue';
import './assets/css/index.scss';
//引入字体
import VueViewer from 'v-viewer';
import { Lazyload } from 'vant';
import touch from 'vue3-hand-mobile';
import App from './App.vue';
// import './assets/font/font.css';
import { register } from './register';
import router from './router';
import { directive } from './utils/directive';
import { $post } from './utils/request';
// import '@/assets/js/uni.webview.1.5.4.js';
// import Vconsole from 'vconsole';

const app = createApp(App);
app.use(router);
app.use(createPinia());
app.use(Lazyload, {
  lazyComponent: true
});
// const vConsole = new Vconsole() as any;
// app.use(vConsole);
// app.use(ConfigProvider);
const prototype = app.config.globalProperties;
prototype.$post = $post;
// prototype.$dialog = $dialog;
app.use(touch);
register(app);
directive(app);
// directive(app);

// 去掉控制台警告
app.config.warnHandler = () => null;
app.use(VueViewer as any);
app.mount('#app');
window.vm = app as any;
// 定义方法给安卓端调用
const screenWidth = window.innerWidth;
// alert(screenWidth);
function setRem() {
  let baseSize = 37.5; // 默认基准值（适用于手机）
  baseSize = screenWidth / 20; // 按比例调整基准值
  document.documentElement.style.fontSize = baseSize + 'px';
}
if (screenWidth >= 600) {
  setRem();
  window.addEventListener('resize', setRem);
}
