/**
 * 图片分类相关 API 接口
 */
import axios from "@/api/axios"
export function getImageClassList(page){
    return axios.get("/admin/image_class/" + page)
}
export function creatImageClass(data){
    return axios.post("/admin/image_class", data)
}
export function updateImageClass(id,data){
    return axios.post("/admin/image_class/"+id, data)
}
export function deleteImageClass(id){
    return axios.post(`/admin/image_class/${id}/delete`, {})
}