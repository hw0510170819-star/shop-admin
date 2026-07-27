<!--
 * 首页/数据统计看板
-->
<template>
    <div>
        <el-row :gutter="20" v-permission="['getStatistics1,GET']">
            <el-col :span="6" v-for="(item, index) in panels" :key="index">
                <el-skeleton style="width: 100%" animated :loading="loading">
                    <!-- 骨架占位 -->
                    <template #template>
                        <el-card shadow="hover" class="border-0">
                            <template #header>
                                <div class="flex justify-between">
                                    <el-skeleton-item variant="text" style="width: 50%" />
                                    <el-skeleton-item variant="text" style="width: 10%" />
                                </div>
                            </template>
                            <el-skeleton-item variant="h3" style="width: 80%" />
                            <el-divider />
                            <div class="flex justify-between text-sm text-gray-500">
                                <el-skeleton-item variant="text" style="width: 50%" />
                                <el-skeleton-item variant="text" style="width: 10%" />
                            </div>
                        </el-card>
                    </template>

                    <!-- 真实数据 -->
                    <el-card shadow="hover" class="border-0 skeleton-real">
                        <template #header>
                            <div class="flex justify-between">
                                <span class="text-sm">{{ item.title }}</span>
                                <el-tag :type="item.unitColor" effect="light">
                                    {{ item.unit }}
                                </el-tag>
                            </div>
                        </template>
                        <span class="text-3xl font-bold text-gray-500">
                            <CountTo :value="item.value"/>
                        </span>
                        <el-divider />
                        <div class="flex justify-between text-sm text-gray-500">
                            <span>{{ item.subTitle }}</span>
                            <span>{{ item.subValue }}</span>
                        </div>
                    </el-card>
                </el-skeleton>
            </el-col>
        </el-row>
        <IndexNavs/>
        <el-row :gutter="20" class="mt-5">
            <el-col :span="12" :offset="0"> <IndexChart v-permission="['getStatistics3,GET']"/> </el-col>
            <el-col :span="12" :offset="0" v-permission="['getStatistics2,GET']">
                <IndexCard title="店铺及商品提示" tip="店铺及商品提示" :btns="goods" class="mb-3"/>
                <IndexCard title="交易提示" tip="需要立即处理的交易订单" :btns="order"/>
            </el-col>
        </el-row>
        
    </div>
    
</template>

<script setup>
import { ref } from "vue"
import {
    getstatistics1,getstatistics2
} from "@/api/index"
import CountTo from "@/components/CountTo.vue"
import IndexNavs from "@/components/indexNavs.vue"
import IndexChart from "@/components/indexChart.vue"
import IndexCard from "@/components/indexCard.vue"
const panels = ref([{}, {}, {}, {}])
const loading = ref(true)
getstatistics1().then(res => {
    panels.value = res.panels
}).finally(() => {
    loading.value = false
})
const goods = ref([])
const order = ref([])
getstatistics2().then(res=>{
    goods.value =res.goods
    order.value =res.order
})

</script>

<style scoped>
.skeleton-real {
  animation: skeleton-fade-in 0.5s ease-out;
}

@keyframes skeleton-fade-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
