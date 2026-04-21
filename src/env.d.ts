/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/ban-types
  const component: DefineComponent<{}, {}, any>;
  export default component;
}
declare module 'axios';
declare module 'leaflet';
declare global {
  interface IResponse<T = any> {
    Code: number;
    Msg: string;
    Data: T;
  }
  interface IObject<T> {
    [index: string]: T;
  }
}

// *.d.ts文件中
declare interface Window {
  domainUrl: string;
  vm: object;
  postJS: object;
  $p: any;
  mineInterface: any;
  uni: any;
  pinia: any;
  onBackPress: any;
  getImageData: any;
  ammagicianScanCallback: any;
  cameraScanCallback: any;
}
declare module '*.vue' {
  import type { DefineComponent } from 'vue';

  // eslint-disable-next-line @typescript-eslint/ban-types, @typescript-eslint/no-explicit-any
  const vueComponent: DefineComponent<{}, {}, any>;

  export default vueComponent;
}
declare module 'fabric';
declare module 'vue3-hand-mobile';
declare const T: any;
