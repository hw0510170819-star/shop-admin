/**
 * 商品分类管理 API
 */
import axios from '@/api/axios'

export function getCategoryList(){
    return axios.get('/admin/category')
}
export function createCategory(data){
    return axios.post('/admin/category', data)
}
export function updateCategory(id,data){
    return axios.post(`/admin/category/${id}`, data)
}
export function deleteCategory(id){
    return axios.post(`/admin/category/${id}/delete`, {})
}
export function updateCategoryStatus(id,status){
    return axios.post(`/admin/category/${id}/update_status`, {status})
}