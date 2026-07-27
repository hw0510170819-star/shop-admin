/**
 * 系统配置 API
 */
import axios from '@/api/axios'

export function getSetting(){
    return axios.get('/admin/setting')
}
export function updateSetting(data){
    return axios.post('/admin/setting', data)
}