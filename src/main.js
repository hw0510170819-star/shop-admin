/**
 * Vue 应用入口文件
 */
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import {router} from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import store from '@/store/index'
// 在 app.mount 之前加

const app = createApp(App)
app.use(store)
app.use(router)
app.use(ElementPlus)
import 'virtual:windi.css'
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
import "@/permission"
import "nprogress/nprogress.css"
import permission from './directives/permission'
app.use(permission)
app.mount('#app')

