import { defineStore } from 'pinia';
export const buttonStore = defineStore('buttonStore', {
  state: () => {
    return {
      showBtnLoading: false
    };
  }
});
