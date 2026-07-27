/**
 * 管理员相关组合式函数
 */
import { ref, reactive } from 'vue'
import { updatepassword } from '@/api/manager'
import { showModel } from '@/composables/util';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { toast } from '@/composables/util'

export function useRepassword() {
    const store = useStore()
    const router = useRouter()
    //修改密码
    const formDrawerRef = ref(null)
    const loginRef = ref(null)
    const loginForm = reactive({
        oldpassword: '',
        password: '',
        repassword: '',

    })
    const loading = ref(false)
    const loginRules = {

        oldpassword: [{ required: true, message: '旧密码不能为空', trigger: 'blur' },
        { min: 5, max: 16, message: '密码长度5-16位', trigger: 'blur' }
        ],
        password: [{ required: true, message: '新密码不能为空', trigger: 'blur' },
        { min: 5, max: 16, message: '密码长度5-16位', trigger: 'blur' }
        ],
        repassword: [{ required: true, message: '确认密码不能为空', trigger: 'blur' },
        { min: 5, max: 16, message: '密码长度5-16位', trigger: 'blur' }
        ],

    }
    //提交
    const handleLogin = async () => {

        // Element Plus validate() 校验失败时会 reject Promise，不会返回 false
        try {
            formDrawerRef.value.showLoading()
            await loginRef.value.validate()
            loading.value = true
            updatepassword(loginForm).then(res => {
                toast("修改密码成功，请重新登录")
                store.dispatch("logout")
                router.push("/login")
            }).catch(err => {
                toast(err.response?.data?.msg || "修改失败", "error")
            }).finally(() => {
                formDrawerRef.value.hideLoading()
            })
        } catch {
            return  // 校验不通过直接返回
        }


    }

    const openRePasswordForm = () => formDrawerRef.value.open()
    return {
        formDrawerRef,
        loginForm,
        loginRules,
        loginRef,
        handleLogin,
        openRePasswordForm
    }
}
//退出登录
export function useLogout() {
    const store = useStore()
    const router = useRouter()
    function handlelogout() {
        showModel("是否要退出登录").then(res => {
            store.dispatch("logout")
            router.push("/login")
            toast("退出登录成功")
        })
    }
    return {
        handlelogout
    }
}
