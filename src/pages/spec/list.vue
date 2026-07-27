<template>
    <el-card shadow="never" class="border-0">
        <ListHeader @create="handleCreate" @refresh="getData" />
        <el-table :data="tableData" stripe style="width: 100%" v-loading="loading">
            <el-table-column prop="name" label="规格名称" min-width="200" />
            <el-table-column prop="default" label="规格值" width="300" show-overflow-tooltip />
            <el-table-column prop="order" label="排序" width="100" align="center" />
            <el-table-column label="状态" width="120">
                <template #default="{ row }">
                    <el-switch :model-value="row.status" :active-value="1" :inactive-value="0"
                        @change="handleStatusChange($event, row)" :loading="row.statusLoading" />
                </template>
            </el-table-column>
            <el-table-column label="操作" width="250" align="center">
                <template #default="scope">
                    <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
                    <el-popconfirm width="220" icon-color="#626AEF" title="是否要删除该规格？"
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
            <el-form :model="form" ref="formRef" :rules="rules" label-width="100px" :inline="false">
                <el-form-item label="规格名称" prop="name">
                    <el-input v-model="form.name" placeholder="规格名称"></el-input>
                </el-form-item>
                <el-form-item label="规格值" prop="default">
                    <el-input v-model="form.default" placeholder="多个值用逗号分隔，如：S,M,L"></el-input>
                </el-form-item>
                <el-form-item label="排序" prop="order">
                    <el-input-number v-model="form.order" :min="0" :max="10000" />
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-switch v-model="form.status" :active-value="1" :inactive-value="0"></el-switch>
                </el-form-item>
            </el-form>
        </FormDrawer>
    </el-card>
</template>
<script setup>
import { getSpecList, createSpec, updateSpec, deleteSpec, updateSpecStatus } from '@/api/spec';
import ListHeader from '@/components/ListHeader.vue';
import FormDrawer from '@/components/FormDrawer.vue';
import { useInitTable, useInitForm } from '@/composables/useCommon';

const {
    currentPage,
    tableData,
    loading,
    total,
    limit,
    getData,
    handleDelete,
    handleStatusChange
} = useInitTable({
    getList: getSpecList,
    delete: deleteSpec,
    updateStatus: updateSpecStatus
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
    form: { name: "", default: "", order: 50, status: 1 },
    rules: {
        name: [{ required: true, message: '规格名称不能为空', trigger: 'blur' }],
        default: [{ required: true, message: '规格值不能为空', trigger: 'blur' }]
    },
    getData,
    update: updateSpec,
    create: createSpec
})
</script>
<style lang="scss" scoped></style>