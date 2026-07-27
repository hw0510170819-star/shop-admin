<template>
    <el-card shadow="never" class="border-0">
        <ListHeader @create="handleCreate" @refresh="getData" />
        <el-table :data="tableData" stripe style="width: 100%" v-loading="loading">
            <el-table-column prop="name" label="等级名称" min-width="150" />
            <el-table-column prop="level" label="权重" width="80" align="center" />
            <el-table-column prop="discount" label="折扣率" width="100">
                <template #default="{ row }">{{ row.discount }}%</template>
            </el-table-column>
            <el-table-column prop="max_price" label="累计消费" width="120">
                <template #default="{ row }">￥{{ row.max_price }}</template>
            </el-table-column>
            <el-table-column prop="max_times" label="累计次数" width="100" align="center" />
            <el-table-column label="状态" width="120">
                <template #default="{ row }">
                    <el-switch :model-value="row.status" :active-value="1" :inactive-value="0"
                        @change="handleStatusChange($event, row)" :loading="row.statusLoading" />
                </template>
            </el-table-column>
            <el-table-column label="操作" width="250" align="center">
                <template #default="scope">
                    <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
                    <el-popconfirm width="220" icon-color="#626AEF" title="是否要删除该等级？"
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
                <el-form-item label="等级名称" prop="name">
                    <el-input v-model="form.name" placeholder="等级名称"></el-input>
                </el-form-item>
                <el-form-item label="等级权重" prop="level">
                    <el-input-number v-model="form.level" :min="1" :max="100" />
                </el-form-item>
                <el-form-item label="折扣率" prop="discount">
                    <el-input-number v-model="form.discount" :min="0" :max="100" />%
                </el-form-item>
                <el-form-item label="累计消费" prop="max_price">
                    <el-input-number v-model="form.max_price" :min="0" :max="999999" />
                </el-form-item>
                <el-form-item label="累计次数" prop="max_times">
                    <el-input-number v-model="form.max_times" :min="0" :max="99999" />
                </el-form-item>
                <el-form-item label="状态" prop="status">
                    <el-switch v-model="form.status" :active-value="1" :inactive-value="0"></el-switch>
                </el-form-item>
            </el-form>
        </FormDrawer>
    </el-card>
</template>
<script setup>
import { getUserLevelList, createUserLevel, updateUserLevel, deleteUserLevel, updateUserLevelStatus } from '@/api/user_level';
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
    getList: getUserLevelList,
    delete: deleteUserLevel,
    updateStatus: updateUserLevelStatus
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
    form: { name: "", level: 1, discount: 0, max_price: 0, max_times: 0, status: 1 },
    rules: {
        name: [{ required: true, message: '等级名称不能为空', trigger: 'blur' }],
        level: [{ required: true, message: '等级权重不能为空', trigger: 'blur' }]
    },
    getData,
    update: updateUserLevel,
    create: createUserLevel
})
</script>
<style lang="scss" scoped></style>