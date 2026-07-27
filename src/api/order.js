/**
 * 订单管理 API
 */
import axios from '@/api/axios'

export function getOrderList(page){
    return axios.get(`/admin/order/${page}`)
}
export function deleteOrder(ids){
    var idArr = Array.isArray(ids) ? ids : [ids]
    return axios.post('/admin/order/delete_all', {ids: idArr})
}
