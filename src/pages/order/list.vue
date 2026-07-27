<template>
    <el-card shadow="never" class="border-0">
        <div class="flex items-center justify-end mb-4"><el-tooltip effect="dark" content="刷新数据" placement="top-start"><el-button text @click="getData"><el-icon :size="20"><Refresh /></el-icon></el-button></el-tooltip></div>
        <el-table :data="tableData" stripe style="width: 100%" v-loading="loading" :height="600">
            <el-table-column label="订单号" min-width="200"><template #default="{row}">{{ row.no || "-" }}</template></el-table-column>
            <el-table-column prop="total_price" label="金额" width="120"><template #default="{ row }">{{ row.total_price }}</template></el-table-column>
            <el-table-column prop="status" label="状态" width="120">
                <template #default="{ row }"><el-tag :type="orderStatusTag(row.status)" size="small">{{ orderStatusText(row.status) }}</el-tag></template>
            </el-table-column>
            <el-table-column label="下单时间" width="180"><template #default="{row}">{{ row.create_time || "-" }}</template></el-table-column>
            <el-table-column label="操作" width="180" align="center">
                <template #default="scope">
                    <el-popconfirm width="220" icon-color="#626AEF" title="是否要删除该订单？" confirmButtonText="确认" cancelButtonText="取消" @confirm="handleDelete(scope.row.id)">
                        <template #reference><el-button text type="primary" size="small">删除</el-button></template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <div class="flex items-center justify-center mt-5">
            <el-pagination background layout="prev,pager,next" :total="total" :current-page="currentPage" :page-sizes="limit" @current-change="getData" />
        </div>
    </el-card>
</template>
<script setup>
import { Refresh } from '@element-plus/icons-vue';
import { getOrderList, deleteOrder } from '@/api/order';
import { useInitTable } from '@/composables/useCommon';
const { currentPage, tableData, loading, total, limit, getData, handleDelete } = useInitTable({
    getList: getOrderList, delete: deleteOrder
})
const orderStatusMap = { 0: { text: '待付款', tag: 'danger' }, 1: { text: '待发货', tag: 'warning' }, 2: { text: '已发货', tag: 'primary' }, 3: { text: '已完成', tag: 'success' }, 4: { text: '已退款', tag: 'info' } }
const orderStatusTag = (s) => orderStatusMap[s]?.tag || 'info'
const orderStatusText = (s) => orderStatusMap[s]?.text || '未知'
</script>
<style lang="scss" scoped></style>