import { defineComponent, h, inject, ref, resolveComponent } from 'vue';
import { formItemProps } from './form.type';
import { mts } from './form.method';
export default defineComponent({
  props: {
    ...formItemProps
  },
  setup(props, { emit }) {
    const item = ref(props.item) as any;
    const componentName: string = mts.getComponentName(item.value);
    const mainForm: any = inject('mainForm');
    const change = (value: any) => {
      emit('change', value, mainForm);
    };
    const success = (value: any, mainForm: any) => {
      emit('success', value, mainForm);
    };
    const update = (value: any) => {
      mainForm[item.value.key] = value;
    };
    return () =>
      h(
        componentName == 'component'
          ? item.value.render
          : resolveComponent(componentName),
        {
          onChange: change,
          ononSuccess: success,
          onInput: (e: any) => {
            mainForm[item.value.key] = e.target.value;
          },
          'onUpdate:modelValue': update,
          modelValue: mainForm[item.value.key],
          labelValue: mainForm[item.value.labelKey],
          dataVo: mainForm,
          mainForm: mainForm,
          ...item.value,
          item: item.value,
          title: '选择' + item.value.label,
          placeholder:
            (componentName == 'sn-input' ? '请输入' : '请选择') +
            item.value.label,
          editType: item.value.editType || props.editType
        }
      );
  }
});
