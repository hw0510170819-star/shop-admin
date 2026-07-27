<template>
    <el-card shadow="never" class="border-0">
        <!-- 新增|刷新 -->
        <ListHeader @create="handleCreate" @refresh="getData"/>
        <el-table :data="tableData" stripe style="width: 100%" v-loading="loading">
            <el-table-column prop="name" label="角色名称" width="200" />
            <el-table-column prop="desc" label="角色描述" />
             <el-table-column  label="状态" width="500">
                   <template #default="{row}">
                    <el-switch :modelValue="row.status":active-value="1" :inactive-value="0" @change="handleStatusChange($event,row)" :loading="row.statusLoading"
                    :disabled="row.super==1">
                    </el-switch>
                    
                </template>
            </el-table-column>
            <el-table-column label="操作" width="250" align="center">
                <template #default="scope">
                    <el-button type="primary" size="small" text @click="openSetRule(scope.row)">配置权限</el-button>
                    <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>

                    <el-popconfirm width="220" :icon="InfoFilled" icon-color="#626AEF" title="是否要删除该公告？"
                        confirmButtonText="确认" cancelButtonText="取消" @confirm="handleDelete(scope.row.id)">
                        <template #reference>
                            <el-button text type="primary" size="small">
                                删除
                            </el-button>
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
                <el-form-item label="角色名称" prop="name">
                    <el-input v-model="form.name" placeholder="角色名称"></el-input>
                </el-form-item>
                <el-form-item label="角色描述" prop="desc">
                    <el-input v-model="form.desc" placeholder="角色描述" type="textarea" :rows="6"></el-input>

                </el-form-item>
                 <el-form-item label="状态" prop="status"><el-switch v-model="form.status" :active-value="1" :inactive-value="0" >
                    </el-switch></el-form-item>
   
            </el-form>

        </FormDrawer>
<!-- 权限配置 -->
              <FormDrawer ref="setRuleformDrawerRef" title="权限配置" @submit="handleSetRuleSumbmit">
       <el-tree-v2
       node-key="id" :default-expanded-keys="defaultExpandedKeys"
       :check-strictly="checkStrictly"
    style="max-width: 600px"
    :data="ruleList"
    :props="{label:'name',children:'child'}"
    show-checkbox
    :height="treeHeight"
    ref="elTreeRef"
    @check="handleTreeCheck"
  >

    <template #default="{ node,data }">
  <div class="flex items-center">
    <el-tag :type="data.menu? '':'info'" size="small">{{ data.menu?"菜单":"权限" }}</el-tag>
    <span class="ml-2 text-sm">{{ data.name }}</span>
  </div>
    </template>
  </el-tree-v2>




        </FormDrawer>
    </el-card>

</template>

<script setup>
import { ref, nextTick } from 'vue';
import { getRoleList, createRole, updateRole, deleteRole, updateRoleStateus,setRoleRules } from '@/api/role';
import FormDrawer from '@/components/FormDrawer.vue';
import ListHeader from '@/components/ListHeader.vue';
import { useInitTable, useInitForm } from '@/composables/useCommon';
import { getRuleList } from '@/api/rule';
import { toast } from '@/composables/util';
const {

    tableData,
    loading,
    total,
    limit,
    getData,
    handleDelete,
    handleStatusChange
} = useInitTable({

    getList: getRoleList,
 delete:deleteRole,
 updateStatus:updateRoleStateus
        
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
        name: "",
        status:1,
        desc:""
    },
    rules: {
        name: [{ required: true, message: '角色名称不能为空', trigger: 'blur' }],
       
    },
    getData,
    update: updateRole,
    create: createRole
})
const setRuleformDrawerRef = ref(null)
const ruleList = ref([])
const treeHeight = ref(0)
const roleId =ref(0)
 const defaultExpandedKeys =ref([])
 const elTreeRef = ref(null)
 const checkStrictly=ref(false)
 //当前角色拥有的权限id（提交用，含半选）
 const ruleIds = ref([])
 //权限缓存：只存完全勾选的，恢复时避免父级勾选导致子级全部被勾
 const ruleCache = ref({})
 const checkedOnly = ref([])
const openSetRule = (row)=>{
    roleId.value =row.id
    treeHeight.value = window.innerHeight - 170
    //先从缓存拿，没有就用空数组
    ruleIds.value = ruleCache.value[row.id] || []
    getRuleList(1).then(res=>{
        ruleList.value =res.list
        defaultExpandedKeys.value =res.list.map(o=>o.id)
        setRuleformDrawerRef.value.open()
        nextTick(() => {
            if (ruleIds.value.length > 0) {
                elTreeRef.value.setCheckedKeys(ruleIds.value)
            }
        })
    })
}
const handleSetRuleSumbmit =()=>{
setRuleformDrawerRef.value.showLoading()
setRoleRules(roleId.value,ruleIds.value).then(res=>{
ruleCache.value[roleId.value] = [...checkedOnly.value]
toast("配置成功")
getData()
setRuleformDrawerRef.value.close()
}).finally(()=>{
    setRuleformDrawerRef.value.hideLoading()
})
}

const handleTreeCheck =(...e)=>{
const { checkedKeys, halfCheckedKeys } = e[1]
 ruleIds.value=[...checkedKeys,...halfCheckedKeys]
 checkedOnly.value=[...checkedKeys]
}

</script>

<style lang="scss" scoped></style>
