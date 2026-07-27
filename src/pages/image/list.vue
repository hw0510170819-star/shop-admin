<!--
 * 图库管理页面，支持分类管理和图片上传
-->
<template>
   <el-container class="bg-white rounded" :style="{height:h+'px'}">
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
      
        <ImageMain ref="ImageMainRef"/>
      </el-container>
    </el-container>
</template>

<script setup>
import { ref } from 'vue';
import ImageAside from '@/components/imageAside.vue';
import ImageMain from '@/components/imageMain.vue';

const windowHeight =   window.innerHeight || document.body.clientHeight 
const h =windowHeight-64-44-40
const ImageAsideRef = ref(null)
const ImageMainRef = ref(null)
const handleOpenCreate = ()=>ImageAsideRef.value.handleCreate()
 const handleAsideChange = (image_class_id)=>{
ImageMainRef.value.loadData(image_class_id)
 }
 const handleOpenUpload = ()=>ImageMainRef.value.openUploadFile()
</script>

<style  scoped>
.images-header{
    border-bottom: 1px solid #eeeeee;
    @apply flex items-center;
}
.images-aside{
    border-right:1px solid #eeeeee;
    position: relative;
}
.images-main{
    position: relative;
}
.images-aside .top ,.images-main .top{
position: absolute;
top: 0;
right: 0;
left: 0;
bottom: 50px;
overflow-y: auto;
}
.images-aside .bottom ,.images-main .bottom{
    position: absolute;
    bottom: 0;
    height: 50px;
    left: 0;
    right: 0;
@apply flex items-center justify-center;
}
</style>
