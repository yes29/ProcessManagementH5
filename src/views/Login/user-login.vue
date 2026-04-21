<template>
  <sn-nav title="登录"></sn-nav>
  <van-form @submit="handleLogin" class="mt20 mar20">
    <van-cell-group>
      <van-field
        v-model="loginForm.loginName"
        name="用户名"
        label="用户名"
        placeholder="用户名"
        :rules="[{ required: true, message: '请填写用户名' }]"
      />
      <van-field
        v-model="loginForm.loginPwd"
        type="password"
        name="密码"
        label="密码"
        placeholder="密码"
        :rules="[{ required: true, message: '请填写密码' }]"
      />
    </van-cell-group>
    <div style="margin: 16px; margin-top: 36px">
      <van-button round block type="primary" native-type="submit"
        >提交
      </van-button>
    </div>
  </van-form>
</template>

<script lang="ts" setup>
import { removeStorage, setStorage } from '@/utils/common';
import { $post } from '@/utils/request';
import { showConfirmDialog } from 'vant';

import { reactive } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter();
const loginForm = reactive({
  loginName: '',
  loginPwd: ''
});

async function handleLogin() {
  removeStorage('token');
  const res = await $post('login', loginForm);
  // console.log('res', res);
  if (res.code === 1) {
    showConfirmDialog({
      message: '用户名不存在或者密码错误'
    });
  } else {
    setStorage('token', res.token);
    const sysUser = res.userInfo?.orgList?.[0];
    setStorage('userInfo', sysUser);
    router.push({ path: '/home-page' });
  }
}
</script>
