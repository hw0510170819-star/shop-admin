/**
 * 分销板块 API
 */
import axios from '@/api/axios'

export function getDistributionList(page){
    return axios.get(`/admin/distribution/${page}`)
}
export function deleteDistribution(id){
    return axios.post(`/admin/distribution/${id}/delete`, {})
}
