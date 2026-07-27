/**
 * 商品评论管理 API
 */
import axios from '@/api/axios'

export function getCommentList(page){
    return axios.get(`/admin/goods_comment/${page}`)
}
export function updateCommentStatus(id,status){
    return axios.post(`/admin/goods_comment/${id}/update_status`, {status})
}
export function replyComment(id,content){
    return axios.post(`/admin/goods_comment/${id}/reply`, {content})
}