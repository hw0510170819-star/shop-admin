<!--
 * 系统配置页面
 * 支持站点名称、Logo等系统设置项
-->
<template>
    <el-card shadow="never" class="border-0">
        <el-form :model="form" ref="formRef" label-width="120px" v-loading="loading">
            <el-form-item label="网站名称" prop="name">
                <el-input v-model="form.name" placeholder="网站名称" style="max-width: 400px"></el-input>
            </el-form-item>
            <el-form-item label="网站Logo" prop="logo">
                <ChooseImage v-model="form.logo" />
            </el-form-item>
            <el-form-item label="网站描述" prop="description">
                <el-input v-model="form.description" type="textarea" :rows="4" placeholder="网站描述" style="max-width: 400px"></el-input>
            </el-form-item>
            <el-form-item label="是否开启" prop="status">
                <el-switch v-model="form.status" :active-value="1" :inactive-value="0"></el-switch>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="handleSubmit" :loading="submitLoading">保存配置</el-button>
            </el-form-item>
        </el-form>
    </el-card>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { getSetting, updateSetting } from '@/api/setting';
import ChooseImage from '@/components/ChooseImage.vue';
import { toast } from '@/composables/util';

const form = reactive({
    name: "",
    logo: "",
    description: "",
    status: 1
})

const loading = ref(false)
const submitLoading = ref(false)
const formRef = ref(null)

onMounted(() => {
    loading.value = true
    getSetting().then(res => {
        if (res) {
            form.name = res.name || ""
            form.logo = res.logo || ""
            form.description = res.description || ""
            form.status = res.status
        }
    }).finally(() => {
        loading.value = false
    })
})

const handleSubmit = () => {
    submitLoading.value = true
    updateSetting(form).then(res => {
        toast("保存成功")
    }).finally(() => {
        submitLoading.value = false
    })
}
</script>

<style lang="scss" scoped></style>