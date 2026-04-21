export const mts = {
  initMainForm(props: any) {
    const obj = {} as any;
    for (const item of props.columns) {
      for (const k of item as any) {
        if (k.key) {
          obj[k.key] = '';
        }
      }
    }
    const vo = props.afaterView(props.dataVo);
    if (vo && vo[props.modelKey]) {
      return Object.assign({}, obj, vo);
    } else {
      return Object.assign({}, obj, props.initForm || {});
    }
  },
  getBoxList(props: any) {
    const arr: any[] = [];
    props.columns.map((child: any) => {
      const title = child[0].title;
      if (title) {
        // 如果有title, 把描点信息带到锚点项目
        arr.push({
          title: title,
          key: child[0].key
        });
      }
    });
    return arr;
  },
  getMoveNull(obj: any) {
    for (const k in obj) {
      if (!obj[k] && obj[k] !== 0) {
        obj[k] = '';
      }
    }
    return obj;
  },
  handleParams(props: any, mainForm: any) {
    let params = this.getMoveNull(mainForm);
    if (props.builtIn) {
      params = Object.assign({}, params, props.builtIn);
    }
    if (props.beforeSubmit) {
      params = props.beforeSubmit(params);
    }
    return params;
  },
  handleApi(params: any, props: any) {
    const add = '/' + (props.apiAdd || '/add');
    const update = '/' + (props.apiUpdate || '/update');
    const method = params[props.modelKey] ? update : add;
    let api = props.apiCode + method;
    if (props.resetApi) {
      api = props.resetApi(api); // 给重置API的机 会
    }
    return api;
  },
  required(msg: string) {
    return [
      {
        required: true,
        message: msg + '为必填项',
        trigger: ['blur', 'change']
      }
    ];
  },
  getRules(item: any) {
    const rules = mts.required(item.label);
    if (item.rules) {
      return [...item.rules, ...rules];
    }
    return rules;
  },

  getComponentName(item: any) {
    switch (item.type) {
      case 'string':
      case 'input':
      case 'textarea':
      case 'number':
        return 'sn-input'; // 输入框

      case 'select':
        return 'sn-select'; // 下拉选择

      case 'personnel':
        return 'sn-personnel'; // 人员选择
      case 'selectVegetable':
        return 'sn-select-vegetable'; // 菜品选择
      case 'selectList':
        return 'sn-select-list'; // 列表选择

      case 'uploadImgCard':
        return 'sn-upload-img-card'; // 多张图片选项
      case 'uploadImg':
        return 'sn-upload-img'; // 单张图片选项
      case 'upload':
        return 'sn-upload';
      case 'cascader':
        return 'sn-cascader'; // 级联

      case 'date':
      case 'month':
      case 'year':
      case 'datetime':
      case 'datetimerange':
      case 'daterange':
        return 'sn-date-picker'; // 日期日历

      case 'Boolean':
        return 'sn-radio'; // 单选

      case 'radioGroup':
        return 'sn-radio-group'; // 多选
      default:
        return 'component'; // render组件
    }
  }
};
