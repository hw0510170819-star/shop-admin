<!--
 * 菜单权限管理页面，支持树形展示/新增/修改/删除
-->
<template>
   <el-card shadow="never" class="border-0">
  <ListHeader @refresh="getData" @create="handleCreate"/>
  <el-tree class="access-tree"
    :data="tableData"
    :props="{label:'name',children:'child'}"
    @node-click="handleNodeClick" v-loading="loading" node-key="id" :default-expanded-keys="defaultExpandedKeys"
  ><template #default="{ data }">
    <el-tag :type="data.menu ? '' : 'info'" size="small" class="mr-2" effect="light">
        {{ data.menu ? '菜单' : '规则' }}
    </el-tag>
  <el-icon v-if="data.icon" class="mr-1"><component :is="data.icon"/></el-icon>
  <span>{{ data.name }}</span>
  <div class="ml-auto">
    <el-switch :model-value="data.status" :active-value="1" :inactive-value="0" @change="handleStatusChange($event,data)"/>
    <el-button text type="primary" @click.stop="handleEdit(data)">修改</el-button>
    <el-button text type="primary" @click.stop="addChild(data.id)">增加</el-button>
    <el-popconfirm width="220" :icon="InfoFilled" icon-color="#626AEF" title="是否要删除该记录"
                        confirmButtonText="确认" cancelButtonText="取消" @confirm="handleDelete(data.id)">
                        <template #reference>
                            <el-button text type="primary" size="small">
                                删除
                            </el-button>
                        </template>
                    </el-popconfirm>
  </div>
</template>
</el-tree>
   </el-card>
    <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSumbit">
            <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
                <el-form-item label="上级菜单" prop="rule_id">
                    
                     <el-cascader v-model="form.rule_id" :options="options" :props="{value:'id', label:'name',children:'child',checkStrictly:true,emitPath:false }" placeholder="请选择上级菜单"/>
                </el-form-item>
                <el-form-item label="菜单/规则" prop="menu">
                     <el-radio-group v-model="form.menu">
         <el-radio :value="1">菜单</el-radio>
         <el-radio :value="0">规则</el-radio>
    </el-radio-group>
                </el-form-item>
                <el-form-item label="名称" prop="name">
                    <el-input v-model="form.name" style="width: 30%;" placeholder="名称"></el-input>
                </el-form-item>
                   <el-form-item label="菜单图标" prop="icon" v-if="form.menu == 1">
                    <IconSelect  v-model="form.icon"/>
                   
                </el-form-item>
             <el-form-item label="前端路由" prop="frontpath" v-if="form.menu == 1 &&form.rule_id > 0" placeholder="前端路由">
                    <el-input v-model="form.frontpath"></el-input>
                </el-form-item>
             <el-form-item label="后端规则" prop="condition"  v-if="form.menu == 0">
                    <el-input v-model="form.condition"  placeholder="后端规则"></el-input>
                </el-form-item>
                <el-form-item label="请求方式" prop="method" v-if="form.menu == 0">
                    
                    <el-select v-model="form.method" placeholder="请选择请求方式" style="width: 240px">
    <el-option
      v-for="item in ['GET','POST','PUT','DELETE']"
      :key="item"
      :label="item"
      :value="item"
    />
  </el-select>
                </el-form-item>

                <el-form-item label="排序" prop="order">
                   
                    <el-input-number v-model="form.order" :min="0" :max="10000"/>
                </el-form-item>



            </el-form>

        </FormDrawer>
</template>

<script setup>
import { ref } from 'vue';
import FormDrawer from '@/components/FormDrawer.vue';
import ListHeader from '@/components/ListHeader.vue';
import { getRuleList,createRule,updateRule,updateRuleStateus,deleteRule } from '@/api/rule';
import { useInitTable,useInitForm } from '@/composables/useCommon';
import IconSelect from '@/components/IconSelect.vue';
const options =ref([])
const defaultExpandedKeys = ref([])
const{
loading,
tableData,
getData,
 handleDelete,
    handleStatusChange
}
=useInitTable ({
    getList:getRuleList,
    onGetListSuccess:(res)=>{
        options.value =res.rules
        tableData.value = res.list
        defaultExpandedKeys.value = res.list.map(o=>o.id)
    },
    delete:deleteRule,
        updateStatus:updateRuleStateus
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
        rule_id:0,
        menu:0,
        name:"",
        condition:"",
        method:"GET",
        status:1,
        order:50,
        icon:"",
        frontpath:""
    },
    rules: {

    },
    getData,
    update: updateRule,
    create: createRule
})
//添加子分类
const addChild = (id)=>{
    handleCreate()
    form.rule_id =id
    form.status = 1
}
</script>

<style scoped>
.access-tree :deep(.el-tree-node__content) {
    height: 44px;
    font-size: 16px;
}
.access-tree :deep(.el-icon) {
    font-size: 18px;
}
</style>
