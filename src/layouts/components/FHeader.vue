<!--
 * 顶部导航栏组件
-->
<template>
    <div class="f-header">
        <span class="logo">
            <el-icon class="mr-1">
                <Briefcase />
            </el-icon>
            电商后台
        </span>
        <el-icon class="icon-btn" @click="$store.commit('handAsideWidth')">
            <Fold v-if="$store.state.asideWidth=='250px'"/>
            <Expand v-else/>
        </el-icon>
        <!-- 黑色下面提示 -->
        <el-tooltip effect="dark" content="刷新" placement="bottom"> <el-icon class="icon-btn" @click="handlRefresh">
                <Refresh />
            </el-icon></el-tooltip>



        <!-- 右边 -->
        <div class="ml-auto flex items-center">
            <el-tooltip effect="dark" content="全屏" placement="bottom"> <el-icon class="icon-btn" @click="toggle">
                    <FullScreen v-if="!isFullscreen" />
                    <Aim v-else />
                </el-icon></el-tooltip>


            <el-dropdown class="dropdown" @command="handleCommand">
                <span class="flex items-center text-light-50 dropdown-trigger">


                    <el-avatar class="mr-2" :size="25" :src="$store.state.user.avatar" />
                    {{ $store.state.user.username }}
                    <el-icon class="el-icon--right">
                        <arrow-down />
                    </el-icon>
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="rePassword">修改密码</el-dropdown-item>
                        <el-dropdown-item command="logout">退出登录</el-dropdown-item>

                    </el-dropdown-menu>

                </template>
            </el-dropdown>


        </div>
    </div>

    <FormDrawer ref="formDrawerRef" title="修改密码" destroyOnClose @submit="handleLogin">

        <el-form ref="loginRef" :model="loginForm" :rules="loginRules" label-width="80px">
            <el-form-item prop="oldpassword" label="旧密码">
                <el-input v-model="loginForm.oldpassword" placeholder="请输入旧密码"></el-input>
            </el-form-item>
            <el-form-item prop="password" label="新密码">
                <el-input v-model="loginForm.password" show-password placeholder="请输入新密码"></el-input>
            </el-form-item>
            <el-form-item prop="repassword" label="确认密码">
                <el-input v-model="loginForm.repassword" show-password placeholder="请输入确认密码"></el-input>
            </el-form-item>

        </el-form>

    </FormDrawer>
</template>

<script setup>
import FormDrawer from '@/components/FormDrawer.vue'
import { useFullscreen } from '@vueuse/core'
import { useRepassword, useLogout } from '@/composables/useManager'

const { isFullscreen, toggle } = useFullscreen()
const { formDrawerRef, loginForm, loginRules, loginRef, handleLogin, openRePasswordForm } = useRepassword()
const { handlelogout } = useLogout()

const handleCommand = (c) => {
    switch (c) {
        case "logout":
            handlelogout()
            break
        case "rePassword":
            openRePasswordForm()
            break
    }
}

const handlRefresh = () => location.reload()
</script>

<style scoped>
.f-header {
    @apply flex items-center bg-indigo-700 text-light-50 fixed top-0 left-0 right-0;
    height: 64px;
    z-index: 1000;
}

.logo {
    width: 250px;
    @apply flex justify-center items-center text-xl font-thin
}

.icon-btn {
    @apply flex justify-center items-center;
    width: 45px;
    height: 64px;
    font-size: 21px;
    cursor: pointer;
}

.icon-btn:hover {
    @apply bg-indigo-500;
}

.f-header .dropdown {
    height: 64px;
    cursor: pointer;
    @apply flex justify-center items-center mx-5
}

.dropdown-trigger:focus {
    outline: none;
}
</style>
