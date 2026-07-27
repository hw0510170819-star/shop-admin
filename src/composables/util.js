/**
 * 通用工具函数，包含消息提示(toast)、弹窗(showModel)、输入弹窗(showPrompt)等
 */
import { ElNotification,ElMessageBox } from 'element-plus'
import nprogress from 'nprogress'
//消息提示
export function toast(message,type="success",
    dangerouslyUseHTMLString=true){
    ElNotification({
   
    message,
    type,
    dangerouslyUseHTMLString,
    duration:3000
})}
export function showModel(content="提示内容",type="warning",title=""){
   return  ElMessageBox.confirm(
    content,
    title,
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type,
    }
     )
}

//弹出输入框
export function showPrompt(tip,value=""){
return ElMessageBox.prompt(tip,'', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    inputValue:value
  })
}
  

//显示全屏loading
export function showFullLoading(){
  nprogress.start()
}
//隐藏全屏loading
export function hideFullLoading(){
  nprogress.done()
}