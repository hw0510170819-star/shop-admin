<!--
 * 通用侧边列表组件
-->
<template>
   <div class="aside-list" :class="{'active' : active}">
                <span class="truncate"><slot/></span>
                <el-button text type="primary" size="small" class="ml-auto px-1" @click.stop="$emit('edit')"><el-icon :size="17"><Edit /></el-icon>
            </el-button>

            <span @click.stop="()=>{}">
 <el-popconfirm
    width="220"
    :icon="InfoFilled"
    icon-color="#626AEF"
    title="是否要删除该分类？" confirmButtonText="确认"
    cancelButtonText="取消" @confirm="$emit('delete')"
  >
    <template #reference>
               <el-button text class="px-1" type="primary" size="small">
              <el-icon :size="17"><Close /></el-icon>
            </el-button>
        </template>
            </el-popconfirm>
            </span>
            
            </div>
</template>

<script setup>
defineProps({
    active:{
        type:Boolean,
        default:false
    }
})
defineEmits(["edit","delete"])
</script>

<style  scoped>
.aside-list{
    border-bottom: 1px solid #f4f4f4;
    cursor: pointer;
    @apply flex items-center p-3 text-sm text-gray-600;
}

.aside-list:hover,.active{
    @apply bg-blue-50;
}
</style>