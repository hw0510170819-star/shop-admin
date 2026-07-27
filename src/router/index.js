import { createWebHistory, createRouter } from 'vue-router'
import Admin from '@/layouts/admin.vue'
import Index from '@/pages/index.vue'
import about from '@/pages/about.vue'
import NotFound from '@/pages/404.vue'
import login from '@/pages/login.vue'
import CategoryList from '@/pages/category/list.vue'
import UserList from '@/pages/user/list.vue'
import CommentList from '@/pages/commont/list.vue'
import ImageList from '@/pages/image/list.vue'
import NoticeList from '@/pages/notice/list.vue'
import SettingBase from '@/pages/setting/base.vue'
import CouponList from '@/pages/coupon/list.vue'
import ManagerList from '@/pages/manager/list.vue'
import AccessList from '@/pages/access/list.vue'
import RoleList from  '@/pages/role/list.vue'
import GoodList from '@/pages/goods/list.vue'
import OrderList from '@/pages/order/list.vue'
import EmptyPage from '@/pages/EmptyPage.vue'
import SpecList from '@/pages/spec/list.vue'
import UserLevelList from '@/pages/user_level/list.vue'

//默认路由，所有用户共享
const routes = [{
 path:"/",
 name:"admin",
 component:Admin,
},{
  path:"/login",
 component:login,
  meta:{
  title:"登录首页"
 }
}
,{ path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }]
//动态路由，用于匹配菜单动态添加路由
const asyncRoutes =[{
  path:"/",
  name:"/",
 component:Index,
 meta:{
  title:"后台首页"
 }
},{
  path:"/category/list",
  name:"/category/list",
 component:CategoryList,
  meta:{
  title:"分类列表"
 }},{
  path:"/user/list",
  name:"/user/list",
component:UserList,
  meta:{
  title:"用户列表"
 }},{
  path:"/comment/list",
  name:"/comment/list",
component:CommentList,
  meta:{
  title:"评价列表"
 }},{
  path:"/image/list",
  name:"/image/list",
component:ImageList,
  meta:{
  title:"图库列表"
 }},{
  path:"/notice/list",
  name:"/notice/list",
component:NoticeList,
  meta:{
  title:"公告列表"
 }},{
  path:"/setting/base",
  name:"/setting/base",
component:SettingBase,
  meta:{
  title:"配置"
 }},{
  path:"/coupon/list",
  name:"/coupon/list",
component:CouponList,
  meta:{
  title:"优惠券列表"
 }},{
  path:"/manager/list",
  name:"/manager/list",
component:ManagerList,
  meta:{
  title:"管理员管理"
 }},{
  path:"/access/list",
  name:"/access/list",
component:AccessList,
  meta:{
  title:"菜单权限管理"
 }},{
  path:"/role/list",
  name:"/role/list",
component:RoleList,
  meta:{
  title:"角色管理"
 }},{
  path:"/skus/list",
  name:"/skus/list",
 component:SpecList,
  meta:{
  title:"规格管理"
 }},{
  path:"/level/list",
  name:"/level/list",
 component:UserLevelList,
  meta:{
  title:"会员等级"
 }},{
  path:"/goods/list",
  name:"/goods/list",
 component:GoodList,
 meta:{
  title:"商品管理"
 }},{
  path:"/order/list",
  name:"/order/list",
component:OrderList,
  meta:{
  title:"订单列表"
 }}]
 export const router = createRouter({
  history: createWebHistory(),
  routes,
})
 //动态添加路由的方法
 export function addRoutes(menus){
    //是否有新的路由
let hasNewRoutes =false
const findAndAddRoutesByMenus = (arr)=>{
arr.forEach(e=>{
  let item = asyncRoutes.find(o=>o.path == e.frontpath)
  if(item && !router.hasRoute(item.path) ){
router.addRoute("admin",item)
hasNewRoutes=true
  }
  if(e.child && e.child.length>0){
    findAndAddRoutesByMenus(e.child)
  }
})
}
findAndAddRoutesByMenus(menus)
return hasNewRoutes
 }

// 直接注册后端菜单可能有的路径，防止frontpath不匹配导致404
var extraPaths = [
  ["/setting/buy", EmptyPage, "交易设置"],
  ["/setting/ship", EmptyPage, "物流设置"],
  ["/distribution/index", EmptyPage, "分销员管理"],
  ["/distribution/setting", EmptyPage, "分销设置"]
]
extraPaths.forEach(function(item) {
  if (!router.hasRoute(item[0])) {
    router.addRoute("admin", { path: item[0], name: item[0], component: item[1], meta: { title: item[2] } })
  }
})

 export default router
