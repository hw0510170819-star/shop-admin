<!--
 * 图库侧边栏组件，显示图片分类列表
-->
<template>
    <div class="images-aside" style="width: 220px;" v-loading="loading">
        <div class="top">

<AsideList :active="activeId == item.id " v-for="(item,index) in list" :key="index" @edit="handleEdit(item)" @delete="handleDelet(item.id)" @click="handleChangeActiveId(item.id)">
    {{item.name}}
</AsideList>

    </div>
    <div class="bottom">
            <el-pagination background layout="prev,  next" :total="total" :current-page="currentPage" :page-sizes="limit"
            @current-change="getData"
            />
        </div>
    </div>

<FormDrawer :title="drawerTitle" ref="formDrawerRef" @submit="handleSubmit">

<el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false" >
    <el-form-item label="分类名称" prop="name">
        <el-input v-model="form.name"></el-input>
    </el-form-item>
    <el-form-item label="排序" prop="order">
        <el-input-number v-model="form.order" :min="0" :max="100"/>
    </el-form-item>

</el-form>


</FormDrawer>

</template>

<script setup>
import { reactive, ref, computed } from 'vue';
import { getImageClassList,
    creatImageClass,updateImageClass,deleteImageClass
 } from '@/api/image-class.js';
import AsideList from './AsideList.vue';
import FormDrawer from './FormDrawer.vue';
import { toast } from '@/composables/util.js';
//加载动画
const loading =ref(false)
const list = ref([])


//分页
const currentPage = ref(1)
const total = ref(0)
const limit = ref(10)
//获取数据
function getData(p=null, keepActive=false){
    if(typeof p == "number"){
        currentPage.value =p
    }
    loading.value = true
    getImageClassList(currentPage.value).then(res=>{
        total.value = res.totalCount
       list.value = res.list
       if(!keepActive){
           let item = list.value[0]
           if(item){
          handleChangeActiveId(item.id)
           }
       }
    })
    .finally(()=>{
     loading.value = false
    })
}
getData()
const editId = ref(0)
const drawerTitle = computed(()=>editId.value ? "修改": "新增")
const formDrawerRef = ref(null)


const form = reactive({
    name:"",
    order:50
})
const rules ={
    name:[
        { required: true, message: '图库分类不能为空', trigger: 'blur' }
    ]
}
  const formRef =ref(null)
  const handleSubmit = ()=>{
    formRef.value.validate().then(()=>{
        formDrawerRef.value.showLoading()
        const fun = editId.value > 0 ? updateImageClass(editId.value, form) : creatImageClass(form)
        
        fun.then(res=>{
            toast(drawerTitle.value + "成功")
            getData(editId.value > 0 ? currentPage.value : 1, editId.value > 0)
            formDrawerRef.value.close()
        })
        .catch(err=>{
            toast(err.response?.data?.msg || "创建失败", "error")
        })
        .finally(()=>{
            formDrawerRef.value.hideLoading()
        })
    }).catch(()=>{
        // 校验失败，不做任何事
    })
  }

//新增
  const handleCreate = ()=> {
    editId.value = 0
    form.name=""
    form.order=50
    formDrawerRef.value.open()
}
//编辑
const handleEdit=(row)=>{
    editId.value = row.id
form.name = row.name
form.order =row.order
formDrawerRef.value.open()
}
// 删除
const handleDelet=(id)=>{
loading.value = true
deleteImageClass(id)
.then(res=>{
toast("删除成功")
getData()
})
.catch(err=>{
    toast(err.response?.data?.msg || "删除失败", "error")
})
.finally(()=>{
    loading.value = false
})
}

// 选中图库分类ID
const activeId =ref(0)
const emit = defineEmits(["change"])
//切换分类
function handleChangeActiveId(id){
activeId.value = id
emit("change",id)
}


defineExpose({
   handleCreate
})
</script>

<style scoped>
.images-aside{
    border-right:1px solid #eeeeee;
    position: relative;
}
.images-aside .top{
position: absolute;
top: 0;
right: 0;
left: 0;
bottom: 50px;
overflow-y: auto;
}
.images-aside .bottom{
    position: absolute;
    bottom: 0;
    height: 50px;
    left: 0;
    right: 0;
@apply flex items-center justify-center;
}

</style>
