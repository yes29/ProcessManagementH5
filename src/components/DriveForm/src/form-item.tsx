import { defineComponent, inject, ref } from 'vue';
import FormItemCmpt from './form-item-cmpt';
import { mts } from './form.method';
import { formItemProps } from './form.type';
export default defineComponent({
  components: { FormItemCmpt },
  props: {
    ...formItemProps
  },
  // setup(props, { emit }) {
  setup(props) {
    const item = ref(props.item);

    const mainForm: any = inject('mainForm');
    const getRules = mts.getRules;
    const change = (value: string) => {
      if (props.item.change) {
        props.item.change(value, mainForm);
      }
      // emit('change', props.item, value);
    };
    const success = (data: object) => {
      if (props.item.success) {
        props.item.success(data, mainForm);
      }
      // emit('success', props.item, value);
    };
    let separator = '：';
    if (item.value.labelPosition === 'top') separator = '';
    return () => (
      <el-form-item
        class={props.editType == 'edit' ? '' : 'view-form-item'}
        title={item.value.label}
        label={item.value.label ? item.value.label + separator : ''}
        prop={item.value.required ? item.value.key : ''}
        label-width={item.value.labelWidth}
        ref="item"
        rules={item.value.required ? getRules(item.value) : {}}
      >
        <FormItemCmpt
          item={item.value}
          mainForm={mainForm.value}
          editType={props.editType}
          onChange={change}
          onSuccess={success}
        />
        {/* {getComponent()} */}
      </el-form-item>
    );
  }
});
