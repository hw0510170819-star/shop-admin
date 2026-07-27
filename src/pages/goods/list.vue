<template>
    <el-card shadow="never" class="border-0">
        <el-form :model="searchForm" label-width="80px" class="mb-3" @submit.prevent>
            <el-row :gutter="20">
                <el-col :span="8">
                    <el-form-item label="关键词">
                        <el-input v-model="searchForm.title" placeholder="商品名称" clearable @keyup.enter="getData" />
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
            <el-table-column prop="title" label="商品名称" min-width="250" show-overflow-tooltip />
            <el-table-column label="价格" width="120">
                <template #default="{ row }">￥{{ row.min_price }}</template>
            </el-table-column>
            <el-table-column prop="stock" label="库存" width="100" align="center" />
            <el-table-column label="上架" width="100" align="center">
                <template #default="{ row }">
                    <el-tag :type="row.status == 1 ? 'success' : 'danger'" size="small">{{ row.status == 1 ? '上架' : '下架' }}</el-tag>
                </template>
            </el-table-column>
            <el-table-column label="操作" width="250" align="center">
                <template #default="scope">
                    <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
                    <el-popconfirm width="220" icon-color="#626AEF" title="是否要删除该商品？"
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
                <el-form-item label="商品名称" prop="title">
                    <el-input v-model="form.title" placeholder="商品名称"></el-input>
                </el-form-item>
                <el-form-item label="分类" prop="category_id">
                    <el-select v-model="form.category_id" placeholder="请选择分类">
                        <el-option v-for="item in categoryOptions" :key="item.id" :label="item.name" :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="价格" prop="min_price">
                    <el-input-number v-model="form.min_price" :min="0" :max="999999" />
                </el-form-item>
                <el-form-item label="原价" prop="min_oprice">
                    <el-input-number v-model="form.min_oprice" :min="0" :max="999999" />
                </el-form-item>
                <el-form-item label="封面" prop="cover">
                    <ChooseImage v-model="form.cover" />
                </el-form-item>
                <el-form-item label="描述" prop="desc">
                    <el-input v-model="form.desc" type="textarea" :rows="3" placeholder="商品描述"></el-input>
                </el-form-item>
                <el-form-item label="库存" prop="stock">
                    <el-input-number v-model="form.stock" :min="0" :max="999999" />
                </el-form-item>
                <el-form-item label="预警库存" prop="min_stock">
                    <el-input-number v-model="form.min_stock" :min="0" :max="999999" />
                </el-form-item>
                <el-form-item label="显示库存" prop="stock_display">
                    <el-switch v-model="form.stock_display" :active-value="1" :inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item label="上架" prop="status">
                    <el-switch v-model="form.status" :active-value="1" :inactive-value="0"></el-switch>
                </el-form-item>
            </el-form>        </FormDrawer>
    </el-card>
</template>

<script setup>
import { ref, nextTick } from 'vue';
import { getGoodsList, createGoods, updateGoods, deleteGoods } from '@/api/goods';
import { getCategoryList } from '@/api/category';
import ListHeader from '@/components/ListHeader.vue';
import FormDrawer from '@/components/FormDrawer.vue';
import ChooseImage from '@/components/ChooseImage.vue';
import { useInitTable, useInitForm } from '@/composables/useCommon';

var categoryOptions = ref([])
getCategoryList().then(function(res) {
  categoryOptions.value = Array.isArray(res) ? res : (res.list || [])
}).catch(function(){})

const {
    searchForm,
    resetSearchForm,
    currentPage,
    tableData,
    loading,
    total,
    limit,
    getData,
    handleDelete
} = useInitTable({
    searchForm: { title: "", tab: "all" },
    getList: getGoodsList,
    delete: deleteGoods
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
        title: "",
        category_id: 5,
        cover: "",
        desc: "",
        unit: "件",
        stock: 0,
        min_stock: 10,
        status: 1,
        stock_display: 1,
        min_price: 0,
        min_oprice: 0
    },
    rules: {
        title: [{ required: true, message: '商品名称不能为空', trigger: 'blur' }],
        category_id: [{ required: true, message: '分类ID不能为空', trigger: 'blur' }]
    },
    getData,
    update: updateGoods,
    create: createGoods
})
</script>

<style lang="scss" scoped></style>