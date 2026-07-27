<!--
 * 登录页面
-->
<template>
  <el-row class="login-container">
    <!-- 左侧蓝色区域 -->
    <el-col :lg="16" :md="12" class="left">
      <div class="text-white text-3xl md:text-4xl font-bold text-center">
        后台管理系统
        <p class="mt-2 text-lg opacity-90">商城后台管理系统</p>
      </div>
    </el-col>

    <!-- 右边登录页面 -->
    <el-col :lg="8" :md="12" class="bg-white flex flex-col items-center justify-center px-6 py-10 min-h-[500px]">
      <div class="w-[420px] px-4">
        <div class="text-center mb-8">
          <h2 class="text-2xl font-bold text-gray-800">欢迎登录</h2>
          <p class="text-gray-500 mt-2">商城后台管理系统</p>
        </div>

        <!-- 登录切换标签 -->
        <el-tabs v-model="loginType" class="mb-6">
          <el-tab-pane label="账号登录" name="account"></el-tab-pane>
          <el-tab-pane label="手机登录" name="phone"></el-tab-pane>
        </el-tabs>

        <!-- 登录表单 -->
        <el-form ref="loginRef" :model="loginForm" :rules="loginRules">
          <!-- 账号登录表单 -->
          <template v-if="loginType === 'account'">
            <el-form-item prop="username">
              <el-input v-model="loginForm.username" prefix-icon="User" placeholder="请输入账号"></el-input>
            </el-form-item>

            <el-form-item prop="password">
              <el-input v-model="loginForm.password" prefix-icon="Lock" show-password placeholder="请输入密码"></el-input>
            </el-form-item>
          </template>

          <template v-else>
            <el-form-item prop="phone">
              <el-input v-model="loginForm.phone" prefix-icon="phone" placeholder="请输入手机号"></el-input>
            </el-form-item>

            <el-form-item prop="code">
              <el-input v-model="loginForm.code" placeholder="请输入验证码">
                <template #append>
                  <el-button>获取验证码</el-button>
                </template>
              </el-input>
            </el-form-item>
          </template>

          <el-form-item>
            <el-button type="primary" class="w-full h-10 text-base" @click="handleLogin">
              登录
            </el-button>
          </el-form-item>
        </el-form>

        <div class="text-center text-gray-400 text-sm mt-6">其他登录</div>
        <div :loading="loading" class="flex justify-center gap-8 mt-4 text-xl text-gray-500 ">
          <el-icon><ChatDotSquare /></el-icon>
          <el-icon><Message /></el-icon>
          <el-icon><Connection /></el-icon>
        </div>
      </div>
    </el-col>
  </el-row>
</template>

<script setup>
import { reactive, ref,onMounted,onBeforeUnmount} from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

import { toast } from '@/composables/util'
import { setoken } from '@/composables/auth'


const router = useRouter()
const store = useStore()  // ← 少了这一行！

const loginRef = ref(null)
const loginType = ref('account')
const loading =ref(false)
const loginForm = reactive({
  username: '',
  password: '',
  phone: '',
  code: '',
})
onMounted(() => {
  loginForm.username = 'admin'
  loginForm.password = 'admin'
})

const loginRules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' },
    { min: 3, max: 16, message: '账号长度3-16位', trigger: 'blur' }
  ],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' },
    { min: 3, max: 16, message: '密码长度3-16位', trigger: 'blur' }
  ],
  phone: [{ required: true, message: '手机号不能为空', trigger: 'blur' }],
  code: [{ required: true, message: '验证码不能为空', trigger: 'blur' },
    { min: 6, max: 6, message: '验证码长度必须是6个字符', trigger: 'blur' }
  ],
}

const handleLogin = async () => {
  // Element Plus validate() 校验失败时会 reject Promise，不会返回 false
  try {
    await loginRef.value.validate()
  } catch {
    return  // 校验不通过直接返回
  }
store.dispatch("login",loginForm).then(res=>{
  toast("登录成功")
  router.push("/")
}).finally(()=>{
     loading.value=false})

      
    }
    //监听回车时间
    function onKeyup(e){
     if(e.key=="Enter")handleLogin()
    }
    
//添加键盘监听
onMounted(()=>{
document.addEventListener("keyup",onKeyup)
} )
//移除监听时间
onBeforeUnmount(()=>{
document.removeEventListener("keyup",onKeyup)
} )
</script>

<style scoped>
.login-container{
    @apply min-h-screen
}
.login-container .left { @apply
 bg-sky-400 flex py-16 lg:py-0 items-center justify-center

}
</style>
