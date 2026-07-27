/**
 * 后台首页统计相关 API 接口
 */
import axios from '@/api/axios'

export function getstatistics1(){
    return axios.get("/admin/statistics1")
}
export function getstatistics3(type){
    return axios.get("/admin/statistics3?type=" + type)
}
export function getstatistics2(){
    return axios.get("/admin//statistics2")
}
