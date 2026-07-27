/**
 * 优惠券管理 API
 */
import axios from '@/api/axios'

export function getCouponList(page, query = {}){
    let q = []
    for (const key in query) {
        if(query[key]) q.push(key + "=" + encodeURIComponent(query[key]))
    }
    let r = q.join("&")
    r = r ? ("?" + r) : ""
    return axios.get(`/admin/coupon/${page}${r}`)
}
export function createCoupon(data){
    // 复制一份，不修改原reactive数据
    var postData = Object.assign({}, data)
    if (postData.start_time && typeof postData.start_time !== 'number') {
        postData.start_time = Math.floor(new Date(postData.start_time).getTime() / 1000)
    }
    if (postData.end_time && typeof postData.end_time !== 'number') {
        postData.end_time = Math.floor(new Date(postData.end_time).getTime() / 1000)
    }
    return axios.post('/admin/coupon', postData)
}
export function updateCoupon(id,data){
    var postData = Object.assign({}, data)
    if (postData.start_time && typeof postData.start_time !== 'number') {
        postData.start_time = Math.floor(new Date(postData.start_time).getTime() / 1000)
    }
    if (postData.end_time && typeof postData.end_time !== 'number') {
        postData.end_time = Math.floor(new Date(postData.end_time).getTime() / 1000)
    }
    return axios.post(`/admin/coupon/${id}`, postData)
}
export function deleteCoupon(id){
    return axios.post(`/admin/coupon/${id}/delete`, {})
}
