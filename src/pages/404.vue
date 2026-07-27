<!--
 * 404 页面
-->
<template>
    <div>
 <el-result
        icon="warning"
        title="404提示"
        sub-title="你的页面走丢了"
      >
        <template #extra>
          <el-button type="primary" @click="$router.push('/')">Back</el-button>
        </template>
      </el-result>
    </div>
</template>

<script setup>

</script>

<style  scoped>

</style>