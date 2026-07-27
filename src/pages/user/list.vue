<!--
 * 用户管理页面
 * 支持用户列表、新增/修改/删除用户、状态切换
-->
<template>
    <el-card shadow="never" class="border-0">
                <el-form :model="searchForm" label-width="80px" class="mb-3" @submit.prevent>
            <el-row :gutter="20">
                <el-col :span="8">
                    <el-form-item label="关键词">
                        <el-input v-model="searchForm.keyword" placeholder="用户名" clearable @keyup.enter="getData" />
                    </el-form-item>
                </el-col>
                <el-col :span="8">
                    <div class="flex items-center justify-end">
                        <el-button type="primary" @click="getData">搜索</el-button>
                        <el-button @click="resetSearchForm">重置</el-button>
                    </div>
                </el-col>
            </el-row>
        </el-form>
        <ListHeader @create="handleCreate" @refresh="getData" />
        <el-table :data="tableData" stripe style="width: 100%" v-loading="loading">
            <el-table-column prop="username" label="用户名" width="180" />
            <el-table-column prop="nickname" label="昵称" width="180" />
            <el-table-column label="头像" width="80">
                <template #default="{ row }">
                    <el-avatar :size="40" :src="row.avatar" />
                </template>
            </el-table-column>
            <el-table-column prop="email" label="邮箱" />
            <el-table-column label="状态" width="120">
                <template #default="{ row }">
                    <el-switch :model-value="row.status" :active-value="1" :inactive-value="0"
                        @change="handleStatusChange($event, row)" :loading="row.statusLoading" />
                </template>
            </el-table-column>
            <el-table-column label="操作" width="250" align="center">
                <template #default="scope">
                    <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
                    <el-popconfirm width="220" :icon="InfoFilled" icon-color="#626AEF" title="是否要删除该用户？"
                        confirmButtonText="确认" cancelButtonText="取消" @confirm="handleDelete(scope.row.id)">
                        <template #reference>
                            <el-button text type="primary" size="small">删除</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <div class="flex items-center justify-center mt-5">
            <el-pagination background layout="prev,pager,next" :total="total" :current-page="currentPage"
                :page-sizes="limit" @current-change="getData" />
        </div>
        <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSumbit">
            <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="form.username" placeholder="用户名"></el-input>
                </el-form-item>
                <el-form-item label="昵称" prop="nickname">
                    <el-input v-model="form.nickname" placeholder="昵称"></el-input>
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                    <el-input v-model="form.email" placeholder="邮箱"></el-input>
                </el-form-item>
                <el-form-item label="会员等级" prop="user_level_id">
                    <el-input-number v-model="form.user_level_id" :min="1" :max="100" />
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="form.password" placeholder="留空不修改" type="password"></el-input>
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-switch v-model="form.status" :active-value="1" :inactive-value="0"></el-switch>
                </el-form-item>
            </el-form>
        </FormDrawer>
    </el-card>
</template>

<script setup>
import { ref } from 'vue';
import { InfoFilled } from '@element-plus/icons-vue';
import { getUserList, createUser, updateUser, deleteUser, updateUserStatus } from '@/api/user';
import FormDrawer from '@/components/FormDrawer.vue';
import ListHeader from '@/components/ListHeader.vue';
import { useInitTable, useInitForm } from '@/composables/useCommon';

const {
    searchForm,
    resetSearchForm,
    currentPage,
    tableData,
    loading,
    total,
    limit,
    getData,
    handleDelete,
    handleStatusChange
} = useInitTable({
    searchForm: {
        keyword: ""
    },
    getList: getUserList,
    delete: deleteUser,
    updateStatus: updateUserStatus
})

const {
    formDrawerRef,
    formRef,
    form,
    rules,
    handleSumbit,
    resetForm,
    handleCreate,
    handleEdit
} = useInitForm({
    form: {
        username: "",
        nickname: "",
        email: "",
        password: "",
        user_level_id: 1,
        status: 1
    },
    rules: {
        username: [
            { required: true, message: '用户名不能为空', trigger: 'blur' },
            { min: 4, max: 25, message: '用户名长度4-25个字符', trigger: 'blur' }
        ],
        user_level_id: [{ required: true, message: '会员等级不能为空', trigger: 'blur' }],
        email: [{ type: 'email', message: '邮箱格式不正确', trigger: 'blur' }]
    },
    getData,
    update: updateUser,
    create: createUser
})
</script>

<style lang="scss" scoped></style>