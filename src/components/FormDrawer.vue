<template>
    <!-- 抽屉组件 -->
    <el-drawer v-model="showDrawer" :title="title" :size="size" 
    :close-on-click-modal="false"
    :destroy-on-close="destroyOnClose">
        <div class="formDrawer">
            <div class="body">
                <slot />
            </div>
            <div class="actions">
                <el-button type="primary" @click="submit" :loading="loading">{{confirmText}}</el-button>
                <el-button type="default" @click="close">取消</el-button>
            </div>
        </div>
    </el-drawer>
</template>

<script setup>
import { ref } from "vue"
const showDrawer = ref(false)
const loading = ref(false)
const props = defineProps({
    title:String,
    size:{
        type:String,
        default:"40%"
    },
    destroyOnClose:{
        type:Boolean,
        default:false
    },
    confirmText:{
        type:String,
        default:"提交"
    }
})
const showLoading = ()=>loading.value = true
const hideLoading = ()=>loading.value = false
const open = () => (showDrawer.value = true)
const close = () => (showDrawer.value = false)
//向父组件暴露以下方法
defineExpose({ open, close,showLoading,hideLoading })
//提交
const emit = defineEmits(["submit"])

const submit = () =>emit("submit")
</script>

<style scoped>
.formDrawer {
    width: 100%;
    height: 100%;
    position: relative;
}
.formDrawer .body {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 50px;
    overflow-y: auto;
}
.formDrawer .actions {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 50px;
    display: flex;
    align-items: center;
    gap: 12px;
}
</style>

