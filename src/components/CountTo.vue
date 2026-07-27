<!--
 * 数字滚动动画组件
-->
<template>
    <div>
{{ Number.isInteger(props.value) ? Math.round(d.num) : d.num.toFixed(2) }}
    </div>
</template>

<script setup>
import { reactive, watch } from "vue";
import gsap from "gsap"
import { type } from "windicss/utils";
 const props =defineProps({
    value:{
        type:Number,
        default:0
    }
})
const d =reactive({
    num:0
})
function AnimateValue(){
    gsap.to(d,{
        duration:0.5,
        num:props.value
    })
}
AnimateValue()
watch(()=>props.value,()=>AnimateValue)
</script>

<style lang="scss" scoped>

</style>