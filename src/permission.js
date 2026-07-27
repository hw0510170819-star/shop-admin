/**
 * 路由权限守卫
 */
import {router,addRoutes}from "@/router"
import {getoken}   from "@/composables/auth"
import { toast,showFullLoading,hideFullLoading } from '@/composables/util'
import  store from '@/store/index'
//全局前置守卫
let hasGetInfo =false
 router.beforeEach(async(to,from,next)=>{
//显示loading
 showFullLoading()


  const token =getoken()
//没有登录，强制跳转回登录页
    if(!token&&to.path!="/login"){
        toast("请先登录","error")
	return next({path:"/login"})
}
if(token && to.path == "/login"){
     toast("请勿重复登录","error")
	return next({path:from.path?from.path:"/"})
}
//如果用户登录了，自动获取用户信息，并存储在vuex当中
let hasNewRoutes =false
if(token && !hasGetInfo){
   try{
 let {menus}=await store.dispatch("getinfo")
//动态添加路由
hasGetInfo =true
hasNewRoutes = addRoutes(menus)
// 兜底：未知admin路由显示占位，不跳全局404
if (!router.hasRoute("adminFallback")) {
    router.addRoute("admin", { path: "/:pathMatch(.*)*", name: "adminFallback", component: () => import("@/pages/EmptyPage.vue") })
    hasNewRoutes = true
}

   } catch(e){
    store.dispatch("logout")
    hideFullLoading()
    return next({path:"/login"})
   }
}
//设置页面标题
let title = (to.meta.title?to.meta.title:"")+"商城后台"
document.title=title
hasNewRoutes ? next(to.fullPath):next()

 })
 //全局后置钩子
 router.afterEach((to, from) => {
 hideFullLoading()}
 )
