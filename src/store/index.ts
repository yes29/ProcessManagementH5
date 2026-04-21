import { defineStore } from 'pinia';
export const indexStore = defineStore('indexStore', {
  state: () => {
    return {
      loading: false,
      innerHeight: window.innerHeight
    };
  },
  actions: {
    setLoading(value: boolean) {
      this.loading = value;
    },
    setInnerHeight(value: number) {
      this.innerHeight = value;
    }
  }
});
