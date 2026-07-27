<!--
 * 图片选择组件，支持从图库选择图片
-->
<template>
    <div v-if="modelValue">
        <el-image :src="modelValue" fit="cover" class="w-[100px] h-[100px] rounded border mr-2 mt-3"></el-image>
        
    </div>
    <div class="choose-image-btn" @click="open">
        <el-icon :size="25" class="to-gray-500"><Plus /></el-icon>
<el-dialog
    title="选择图片"
    v-model="dialogVisible"
    width="80%"
    top="5vh"
    >
     <el-container class="bg-white rounded" style="height:70vh;">
      <el-header class="images-header">
        <el-button type="primary" size="small" @click="handleOpenCreate">
            新增图片分类
        </el-button>
        <el-button type="warning" size="small" @click="handleOpenUpload">
            上传图片
        </el-button>
        
      </el-header>
      <el-container>
        <ImageAside ref="ImageAsideRef" @change="handleAsideChange"/>
      
        <ImageMain openChoose ref="ImageMainRef" @choose="handleChoose"/>
      </el-container>
    </el-container>
    <template #footer>
    <span>
        <el-button @click= "close">取消</el-button>
        <el-button type="primary" @click.stop="submit">确定</el-button>
    </span>
    </template>
</el-dialog>

    </div>
</template>

<script setup>
import { ref } from 'vue';
import ImageAside from '@/components/imageAside.vue';
import ImageMain from '@/components/imageMain.vue';
import { stringifyQuery } from 'vue-router';
const dialogVisible = ref(false)
const open = ()=>{
    if (dialogVisible.value) return
    dialogVisible.value = true
}
const close = ()=>{
    dialogVisible.value=false
}


const ImageAsideRef = ref(null)
const ImageMainRef = ref(null)
const handleOpenCreate = ()=>ImageAsideRef.value.handleCreate()
 const handleAsideChange = (image_class_id)=>{
ImageMainRef.value.loadData(image_class_id)
 }
 const handleOpenUpload = ()=>ImageMainRef.value.openUploadFile()
 const props = defineProps({
    modelValue:[String,Array]
 })
 const emit = defineEmits(["update:modelValue"])
 let urls = []
 const handleChoose = (e)=>{
urls = e.map(o=>o.url)
 }
 const submit = ()=>{
if(urls.length){
emit("update:modelValue",urls[0])
close()
}

}

</script>

<style  scoped>
.images-header{
    border-bottom: 1px solid #eeeeee;
    @apply flex items-center;
}
.choose-image-btn{
    @apply w-[100px] h-[100px] rounded border flex items-center justify-center  cursor-pointer hover:(bg-gray-100);
   
    
}
</style>