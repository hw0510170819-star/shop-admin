/**
 * 规格管理 API
 */
import axios from '@/api/axios'

export function getSpecList(page){
    return axios.get(`/admin/skus/${page}`)
}
export function createSpec(data){
    return axios.post('/admin/skus', data)
}
export function updateSpec(id, data){
    return axios.post(`/admin/skus/${id}`, data)
}
export function deleteSpec(ids){
    var idArr = Array.isArray(ids) ? ids : [ids]
    return axios.post('/admin/skus/delete_all', {ids: idArr})
}
export function updateSpecStatus(id, status){
    return axios.post(`/admin/skus/${id}/update_status`, {status})
}
