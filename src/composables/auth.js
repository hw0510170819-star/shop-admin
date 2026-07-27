/**
 * 认证鉴权工具函数，包含token存取和权限判断
 */
import { useCookies } from '@vueuse/integrations/useCookies'
const tokenkey ="admin-token"
const cookie =useCookies()
//获取token
export function getoken(){
    return cookie.get(tokenkey)
}
//设置token
export function setoken(token){
    return cookie.set(tokenkey,token)
}
//清除token
export function removetoken(token){
    return cookie.remove(tokenkey)
}