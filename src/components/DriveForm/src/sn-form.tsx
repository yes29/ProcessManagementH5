import { $msgError, $msgSuccess } from '@/utils/common';
import { $post } from '@/utils/request';
import { defineComponent, provide, ref } from 'vue';
import { formProps } from './form.type';

import { mts } from './form.method';
import './sn-form.scss';
export default defineComponent({
  components: {},
  props: {
    ...formProps
  },
  // expose: ['mainForm', 'handleSubmit', 'resetForm'],
  setup(props, { emit, slots, expose }) {
    const mainForm = ref(mts.initMainForm(props));
    provide('mainForm', mainForm.value);
    const loading = ref(false);
    const formRef = ref({}) as any;
    const columns = props.columns as any;

    // 点击确定
    async function handleSubmit() {
      if (!formRef.value) return;
      await formRef.value.validate((valid: any) => {
        if (valid) {
          saveData();
        } else {
          console.log('error submit!');
        }
      });
    }

    // 通用保存方法
    async function saveData() {
      if (loading.value === true) return;
      const params = mts.handleParams(props, mainForm.value); // 拼接参数
      if (!params) return;
      const api = mts.handleApi(params, props); // 操作api
      if (props.handleConfirm) {
        return props.handleConfirm(params);
      }
      if (!props.apiCode && !props.resetApi) {
        return $msgError('请设置api接口Code！');
      }
      try {
        loading.value = true;
        const res = await $post(api, params);
        loading.value = false;
        $msgSuccess('保存成功');
        emit('successfully', res);
      } catch (err) {
        console.log('err', err);
        loading.value = false;
      }
    }

    // change 请设置change
    function change(item: any, vlaue: any) {
      emit('change', item, mainForm.value, vlaue);
    }
    // 重置表单
    function resetForm() {
      formRef.value.resetFields();
    }
    // 公用数据、方法抛出
    expose({ mainForm, handleSubmit, resetForm });
    // columnsForm处理方式方法
    function columnsForm(child: any) {
      return (
        <>
          {/* <el-row gutter={props.rowGutter}>
            {child.map((item: any) => {
              item.labelPosition = props.labelPosition;
              if ((item.isView && props.editType === 'view') || !item.isView) {
                return (
                  <el-col span={item.span ? item.span : defaultSpan}>
                    <form-item
                      item={item}
                      editType={props.editType}
                      onChange={change}
                    ></form-item>
                  </el-col>
                );
              }
              return '';
            })}
          </el-row> */}
        </>
      );
    }
    return () => (
      <div class="sn-form">
        <van-form
          ref={formRef}
          onSubmit={() => handleSubmit()}
          model={mainForm.value}
          label-width={props.labelWidth}
        >
          {slots.title ? (
            <sn-nav title={props.title} bgColorType="cyan"></sn-nav>
          ) : (
            ''
          )}
          <sn-scroll calcHeight="40">
            {columns.map((child: any) => {
              return columnsForm(child);
            })}

            {slots.others ? slots.others({ mainForm: mainForm }) : null}
          </sn-scroll>
        </van-form>

        {/* {props.editType === 'edit' && props.isFooter ? (
          <div class="el-dialog__footer form-footer">
            <div class="dialog-footer">
              {props.footerSlot ? (
                slots.footer ? (
                  slots.footer()
                ) : null
              ) : (
                <div>
                  <el-button onClick={() => closeDialog()}>取消</el-button>
                  <el-button type="primary" onClick={() => handleSubmit()}>
                    {props.btnText}
                  </el-button>
                </div>
              )}
            </div>
          </div>
        ) : (
          ''
        )} */}
      </div>
    );
  }
});
