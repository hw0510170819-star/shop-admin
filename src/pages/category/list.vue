<!--
 * 商品分类管理页面
 * 支持树形展示、新增/修改/删除分类、状态切换、子分类管理
-->
<template>
    <el-card shadow="never" class="border-0">
        <ListHeader @create="handleCreate" @refresh="getData" />
        <el-tree class="category-tree" :data="tableData" :props="{label:'name',children:'child'}" v-loading="loading"
            node-key="id" :default-expanded-keys="defaultExpandedKeys">
            <template #default="{ data }">
                <el-tag :type="data.status == 1 ? 'success' : 'info'" size="small" class="mr-2" effect="light">
                    {{ data.status == 1 ? '启用' : '禁用' }}
                </el-tag>
                <span>{{ data.name }}</span>
                <div class="ml-auto">
                    <el-switch :model-value="data.status" :active-value="1" :inactive-value="0"
                        @change="handleStatusChange($event, data)" :loading="data.statusLoading" />
                    <el-button text type="primary" @click.stop="handleEdit(data)">修改</el-button>
                    <el-button text type="primary" @click.stop="addChild(data.id)">增加子分类</el-button>
                    <el-popconfirm width="220" :icon="InfoFilled" icon-color="#626AEF" title="是否要删除该分类？"
                        confirmButtonText="确认" cancelButtonText="取消" @confirm="handleDelete(data.id)">
                        <template #reference>
                            <el-button text type="primary" size="small">删除</el-button>
                        </template>
                    </el-popconfirm>
                </div>
            </template>
        </el-tree>
    </el-card>
    <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSumbit">
        <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
            <el-form-item label="上级分类" prop="pid">
                <el-cascader v-model="form.pid" :options="options"
                    :props="{ value: 'id', label: 'name', children: 'child', checkStrictly: true, emitPath: false }"
                    placeholder="请选择上级分类" clearable />
            </el-form-item>
            <el-form-item label="分类名称" prop="name">
                <el-input v-model="form.name" placeholder="分类名称"></el-input>
            </el-form-item>
            <el-form-item label="排序" prop="order">
                <el-input-number v-model="form.order" :min="0" :max="10000" />
            </el-form-item>
            <el-form-item label="状态" prop="status">
                <el-switch v-model="form.status" :active-value="1" :inactive-value="0"></el-switch>
            </el-form-item>
        </el-form>
    </FormDrawer>
</template>

<script setup>
import { ref } from 'vue';
import { InfoFilled } from '@element-plus/icons-vue';
import FormDrawer from '@/components/FormDrawer.vue';
import ListHeader from '@/components/ListHeader.vue';
import { getCategoryList, createCategory, updateCategory, deleteCategory, updateCategoryStatus } from '@/api/category';
import { useInitTable, useInitForm } from '@/composables/useCommon';

const options = ref([])
const defaultExpandedKeys = ref([])

const {
    loading,
    tableData,
    getData,
    handleDelete,
    handleStatusChange
} = useInitTable({
    getList: getCategoryList,
    onGetListSuccess: (res) => {
        //分类API的data直接返回数组，不是{list:[...]}
        tableData.value = res
        options.value = res
        defaultExpandedKeys.value = res.map(o => o.id)
    },
    delete: deleteCategory,
    updateStatus: updateCategoryStatus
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
        pid: null,
        name: "",
        order: 50,
        status: 1
    },
    rules: {
        name: [{ required: true, message: '分类名称不能为空', trigger: 'blur' }]
    },
    getData,
    update: updateCategory,
    create: createCategory
})

const addChild = (id) => {
    handleCreate()
    form.pid = id
}
</script>

<style scoped>
.category-tree :deep(.el-tree-node__content) {
    height: 44px;
    font-size: 16px;
}
</style>