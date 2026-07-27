<!--
 * 标签页导航组件
-->
<template>
    <div class="f-tag-list" :style="{left:$store.state.asideWidth}">
        <el-tabs v-model="activeTab" type="card" class="flex-1" @tab-remove="removeTab" style="min-width:100px;" @tab-change="changeTab">
            <el-tab-pane :closable="item.path != '/'" v-for="item in tabList" :key="item.path" :label="item.title" :name="item.path">
            </el-tab-pane>
        </el-tabs>

        <!-- //下拉框 -->
        <span class="tag-btn">
            <el-dropdown @command="handleClose" trigger="hover">
                <span class="el-dropdown-link">
                    <el-icon>
                        <arrow-down/>
                    </el-icon>
                </span>

                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="clearOther">关闭其他</el-dropdown-item>
                        <el-dropdown-item command="clearAll">全部关闭</el-dropdown-item>
                       
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </span>
    </div>
    <div style="height: 44px;"></div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCookies } from '@vueuse/integrations/useCookies'
const cookie = useCookies()

const route = useRoute()
const router = useRouter()
const activeTab = ref(route.path)
const tabList = ref([
    {
        title: '后台首页',
        path: "/"
    }
])

// 监听路由变化，自动切换高亮并添加标签
watch(() => route.path, (newPath) => {
    activeTab.value = newPath
    const title = route.meta.title || newPath
    const exist = tabList.value.find(t => t.path === newPath)
    if (exist) {
        exist.title = title
    } else {
        tabList.value.push({ title, path: newPath })
    }
    cookie.set("tabList", tabList.value)
})
//初始化标签导航
function  initTabList(){
    let tbs = cookie.get("tabList")
    if(tbs){
        tabList.value = tbs
        var routes = router.getRoutes()
        tabList.value.forEach(function(tab) {
            var r = routes.find(function(o) { return o.path === tab.path })
            if (r && r.meta && r.meta.title) tab.title = r.meta.title
        })
        cookie.set("tabList", tabList.value)
    }
}
initTabList()
const changeTab = (t) => {
    activeTab.value = t
    router.push(t)
}
const removeTab = (targetName) => {
    if (targetName === '/') return
    const tabs = tabList.value
    let activeName = activeTab.value
    if (activeName === targetName) {
        const idx = tabs.findIndex(t => t.path === targetName)
        const next = tabs[idx + 1] || tabs[idx - 1]
        if (next) activeName = next.path
        
    }
    activeTab.value = activeName
    tabList.value = tabs.filter(t => t.path !== targetName)
     cookie.set("tabList", tabList.value)
}
const handleClose =(c)=>{
if(c=="clearAll"){
    //切换回首页
    activeTab.value ="/"
    router.push("/")
    //过滤只剩下首页
    tabList.value =[
    {
        title: '后台首页',
        path: "/"
    }
]
}else if(c=="clearOther"){
    //过滤只剩下首页和当前激活
    tabList.value = tabList.value.filter(tab=>tab.path =="/"||tab.path==activeTab.value)
}

 
 cookie.set("tabList", tabList.value)
}
</script>

<style scoped>
.f-tag-list{
  @apply fixed bg-gray-100 flex items-center;
  top:64px;
  z-index: 999;
  right: 0;
  height: 44px;
}
.tag-btn{
  @apply bg-white rounded ml-auto flex items-center justify-center mr-2 ;
  height: 32px;
}
:deep(.el-tabs__header){
    @apply mb-0
}
:deep(.el-tabs__nav){
   border: 0!important;
}
:deep(.el-tabs__item){
   border: 0!important;
   height: 32px;
   line-height: 32px;
   @apply bg-white mx-1 rounded;
}
.el-dropdown-link {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 16px;
    height: 100%;
}
.el-dropdown-link:focus {
    outline: none;
}
:deep(.el-tabs__nav-next),:deep(.el-tabs__nav-prev){
    line-height: 32px;
    height: 32px;
}
:deep(.is-disabled){
    cursor: not-allowed;
    @apply to-gray-300;
}
</style>
