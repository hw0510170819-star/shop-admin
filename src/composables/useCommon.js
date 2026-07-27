/**
 * 通用组合式函数，提供列表分页(useInitTable)和表单CRUD(useInitForm)逻辑
 */
import { reactive, ref, computed } from 'vue';
import { toast } from '@/composables/util';
//列表，分页，搜索,删除，修改
export function useInitTable(opt = {}) {
    const searchForm = reactive({
        keyword: "",
        ...(opt.searchForm || {})
    })
    const resetSearchForm = () => {
        if (opt.searchForm) {
            for (const key in opt.searchForm) {
                searchForm[key] = opt.searchForm[key]
            }
        } else {
            searchForm.keyword = ""
        }
        getData()
    }
    const tableData = ref([])
    const loading = ref(false)
    //分页
    const currentPage = ref(1)
    const total = ref(0)
    const limit = ref(10)
    //获取数据
    function getData(p = null) {
        if (typeof p == "number") {
            currentPage.value = p
        }
        loading.value = true
        opt.getList(currentPage.value, searchForm).then(res => {
            if (opt.onGetListSuccess && typeof opt.onGetListSuccess == "function") {
                opt.onGetListSuccess(res)
            } else {
                tableData.value = res.list
                total.value = res.totalCount
            }
        })
            .finally(() => {
                loading.value = false
            })
    }

    getData()

    //删除
const handleDelete = (id) => {
    loading.value = true
    opt.delete(id).then(res => {
        toast("删除成功")
        getData()
    })
        .catch(err => {
            toast(err.response?.data?.msg || "删除失败", "error")
        })
        .finally(() => {
            loading.value = false
        })
}

//修改状态
const handleStatusChange = (status,row)=>{
    row.statusLoading = true
    row.status = status
opt.updateStatus(row.id,status).then(res=>{
toast("修改状态成功")
}).catch(err=>{
    row.status = row.status == 1 ? 0 : 1
    toast(err.response?.data?.msg || "修改失败", "error")
}).finally(()=>{
row.statusLoading = false
})
}
    return {
        searchForm,
        resetSearchForm,
        tableData,
        loading,
        total,
        limit,
        getData
        ,handleDelete,
        handleStatusChange
    }
}
//新增，修改
export function useInitForm(opt = {}) {
    //表单部分
    const formDrawerRef = ref(null)
    const formRef = ref(null)
    const form = reactive({
        ...(opt.form || {})
    })
    const rules =opt.rules||{

    }
    const editId = ref(0)
    const drawerTitle = computed(() => editId.value ? "修改" : "新增")
    const handleSumbit = () => {
        formRef.value.validate((valid) => {
            if (!valid) return

            formDrawerRef.value.showLoading()
            const fun = editId.value ? opt.update(editId.value, form) : opt.create(form)
            fun.then(res => {
                toast(drawerTitle.value + "成功")
                opt.getData(1)
                formDrawerRef.value.close()
            })
                .catch(err => {
                    toast(err.response?.data?.msg || "操作失败", "error")
                })
                .finally(() => {
                    formDrawerRef.value.hideLoading()
                })
        })
    }
    //重置表单
    function resetForm(row = false) {
        if (formRef.value) formRef.value.clearValidate()
        if (row) {
            for (const key in form) {
                if (key in row) form[key] = row[key]
            }
        }
    }
    //新建新增
    const handleCreate = () => {
        editId.value = 0
        resetForm(
            opt.form
        )
        formDrawerRef.value.open()
    }
    //编辑
    const handleEdit = (row) => {
        editId.value = row.id
        resetForm(row)
        formDrawerRef.value.open()
    }
    return{
        formDrawerRef,
        formRef,
        form,
        rules,
        editId,
        handleSumbit,
        resetForm,
        handleCreate,
        handleEdit
    }
}

