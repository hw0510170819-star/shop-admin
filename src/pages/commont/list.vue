<template>
    <el-card shadow="never" class="border-0">
        <div class="flex items-center justify-end mb-4">
            <el-tooltip effect="dark" content="刷新数据" placement="top-start">
                <el-button text @click="getData"><el-icon :size="20"><Refresh /></el-icon></el-button>
            </el-tooltip>
        </div>
        <el-table :data="tableData" stripe style="width: 100%" v-loading="loading">
            <el-table-column label="用户" width="150"><template #default="{row}">{{ row.user?.nickname || row.user?.username || row.user_id || "-" }}</template></el-table-column>
            <el-table-column label="商品" min-width="200" show-overflow-tooltip><template #default="{row}">{{ row.goods_item?.title || row.goods_id || "-" }}</template></el-table-column>
            <el-table-column label="评论内容" min-width="250" show-overflow-tooltip><template #default="{row}">{{ row.review?.data || "-" }}</template></el-table-column>
            <el-table-column prop="rating" label="评分" width="80" align="center" />
            <el-table-column label="状态" width="120">
                <template #default="{ row }">
                    <el-switch :model-value="row.status" :active-value="1" :inactive-value="0"
                        @change="handleStatusChange($event, row)" :loading="row.statusLoading" />
                </template>
            </el-table-column>
            <el-table-column label="操作" width="200" align="center">
                <template #default="scope">
                    <el-button type="primary" size="small" text @click="handleReply(scope.row)">回复</el-button>
                </template>
            </el-table-column>
        </el-table>
        <div class="flex items-center justify-center mt-5">
            <el-pagination background layout="prev,pager,next" :total="total" :current-page="currentPage"
                :page-sizes="limit" @current-change="getData" />
        </div>
    </el-card>
</template>

<script setup>
import { ref } from 'vue';
import { Refresh } from '@element-plus/icons-vue';
import { getCommentList, updateCommentStatus } from '@/api/comment';
import { useInitTable } from '@/composables/useCommon';
import { toast } from '@/composables/util';

const {
    currentPage,
    tableData,
    loading,
    total,
    limit,
    getData,
    handleStatusChange
} = useInitTable({
    getList: getCommentList,
    updateStatus: updateCommentStatus
})

const handleReply = (row) => {
    toast('暂不可以回复', 'warning')
}
</script>

<style lang="scss" scoped></style>