/**
 * 菜单权限相关 API 接口
 */
import axios from "@/api/axios";

export function getRuleList(page){
    return axios.get(`/admin/rule/${page}`)
}
export function createRule(data){
    return axios.post("/admin/rule", data)
}
export function updateRule(id,data){
    return axios.post("/admin/rule/",+id, data)
}
export function updateRuleStateus(id,status){
return axios.post(`/admin/rule/${id}/update_status`,{
    status
})
}
export function deleteRule(id){
return axios.post(`/admin/rule/${id}/delete`)
}