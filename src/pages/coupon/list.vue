<!--
 * 优惠券管理页面
 * 支持优惠券列表、新增/修改/删除
-->
<template>
    <el-card shadow="never" class="border-0">
        <ListHeader @create="handleCreate" @refresh="getData" />
        <el-table :data="tableData" stripe style="width: 100%" v-loading="loading" :height="600">
            <el-table-column prop="name" label="优惠券名称" min-width="200" />
            <el-table-column prop="type" label="类型" width="100">
                <template #default="{ row }">
                    <el-tag :type="row.type == 0 ? 'danger' : 'success'" size="small">{{ row.type == 0 ? '满减' : '折扣' }}</el-tag>
                </template>
            </el-table-column>
            <el-table-column prop="value" label="面值" width="100" />
            <el-table-column prop="min_price" label="最低消费" width="100" />
            <el-table-column prop="start_time" label="开始时间" width="180" />
            <el-table-column prop="end_time" label="结束时间" width="180" />
            <el-table-column prop="status" label="状态" width="100">
                <template #default="{ row }">
                    <el-tag :type="row.status == 1 ? 'success' : 'danger'" size="small">{{ row.status == 1 ? '有效' : '失效' }}</el-tag>
                </template>
            </el-table-column>
            <el-table-column label="操作" width="250" align="center">
                <template #default="scope">
                    <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
                    <el-popconfirm width="220" icon-color="#626AEF" title="是否要删除该优惠券？"
                        confirmButtonText="确认" cancelButtonText="取消" @confirm="handleDelete(scope.row.id)">
                        <template #reference>
                            <el-button text type="primary" size="small">删除</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <div class="flex items-center justify-center mt-5">
            <el-pagination background layout="prev,pager,next" :total="total" :current-page="currentPage" :page-sizes="limit" @current-change="getData" />
        </div>
        <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSumbit">
            <el-form :model="form" ref="formRef" :rules="rules" label-width="100px" :inline="false">
                <el-form-item label="优惠券名称" prop="name"><el-input v-model="form.name" placeholder="优惠券名称"></el-input></el-form-item>
                <el-form-item label="类型" prop="type">
                    <el-radio-group v-model="form.type"><el-radio :value="0">满减</el-radio><el-radio :value="1">折扣</el-radio></el-radio-group>
                </el-form-item>
                <el-form-item label="面值" prop="value"><el-input-number v-model="form.value" :min="0" :max="99999" /></el-form-item>
                <el-form-item label="发行量" prop="total"><el-input-number v-model="form.total" :min="1" :max="99999" /></el-form-item>
                <el-form-item label="最低消费" prop="min_price"><el-input-number v-model="form.min_price" :min="0" :max="99999" /></el-form-item>
                <el-form-item label="开始时间" prop="start_time"><el-date-picker v-model="form.start_time" type="datetime" placeholder="选择开始时间" /></el-form-item>
                <el-form-item label="结束时间" prop="end_time"><el-date-picker v-model="form.end_time" type="datetime" placeholder="选择结束时间" /></el-form-item>
                <el-form-item label="排序" prop="order"><el-input-number v-model="form.order" :min="0" :max="10000" /></el-form-item>
                <el-form-item label="状态" prop="status"><el-switch v-model="form.status" :active-value="1" :inactive-value="0"></el-switch></el-form-item>
            </el-form>
        </FormDrawer>
    </el-card>
</template>
<script setup>
import { ref, nextTick } from 'vue';
import { InfoFilled } from '@element-plus/icons-vue';
import { getCouponList, createCoupon, updateCoupon, deleteCoupon } from '@/api/coupon';
import FormDrawer from '@/components/FormDrawer.vue';
import ListHeader from '@/components/ListHeader.vue';
import { useInitTable, useInitForm } from '@/composables/useCommon';
const { currentPage, tableData, loading, total, limit, getData, handleDelete } = useInitTable({
    getList: getCouponList, delete: deleteCoupon
})
const { formDrawerRef, formRef, form, rules, handleSumbit, resetForm, handleCreate, handleEdit } = useInitForm({
    form: { name: "", type: 0, value: 10, total: 100, min_price: 0, start_time: null, end_time: null, order: 50, status: 1 },
    rules: { name: [{ required: true, message: '优惠券名称不能为空', trigger: 'blur' }], value: [{ required: true, message: '面值不能为空', trigger: 'blur' }] },
    getData, update: updateCoupon, create: createCoupon
})
</script>
<style lang="scss" scoped></style>