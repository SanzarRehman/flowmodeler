import{_ as c}from"./BasicForm.vue_vue_type_script_setup_true_lang-D042TRGd.js";import"./BasicForm.vue_vue_type_style_index_0_lang-DfN17ohF.js";import{C as d,a as f}from"./entry/index-Bmsw5SJJ.js";import{P as _}from"./index-09iBEnnK.js";import{M as a,C as i}from"./index-Cldp4PVo.js";import{d as g,a5 as C,_ as b,a6 as n,k as s,u as o,l as u}from"./vue-6-ooaciO.js";import"./antd-DV0kXdni.js";import"./index-DVXJL1_i.js";import"./useWindowSizeFn-DlocUAaC.js";import"./index-BUYCMVUz.js";import"./index-vsJS9e-W.js";import"./uuid-D0SLUWHI.js";import"./useSortable-BlAp7iUn.js";import"./download-CZIODn1p.js";import"./base64Conver-sUr-KUg7.js";import"./index-733l_EZA.js";import"./IconPicker.vue_vue_type_script_setup_true_lang-aBRkxs-b.js";import"./copyTextToClipboard-UARKmxrR.js";import"./index-BoSukpvT.js";import"./useContentViewHeight-BoVy6an5.js";import"./onMountedOrActivated-BL4wQGut.js";const D=g({__name:"Editor",setup(h){const p=[{field:"title",component:"Input",label:"title",defaultValue:"标题",rules:[{required:!0}]},{field:"JSON",component:"Input",label:"JSON",defaultValue:`{
        "name":"BeJson",
        "url":"http://www.xxx.com",
        "page":88,
        "isNonProfit":true,"
        address:{ 
            "street":"科技园路.",
            "city":"江苏苏州",
            "country":"中国"
        },
}`,rules:[{required:!0,trigger:"blur"}],render:({model:e,field:t})=>u(i,{value:e[t],mode:a.JSON,onChange:r=>{e[t]=r},config:{tabSize:10}})},{field:"PYTHON",component:"Input",label:"PYTHON",defaultValue:`def functionname( parameters ):
   "函数_文档字符串"
   function_suite
   return [expression]`,rules:[{required:!0,trigger:"blur"}],render:({model:e,field:t})=>u(i,{value:e[t],mode:a.PYTHON,onChange:r=>{e[t]=r}})}],{createMessage:m}=f();function l(e){m.success("click search,values:"+JSON.stringify(e))}return(e,t)=>(b(),C(o(_),{title:"代码编辑器组件嵌入Form示例"},{default:n(()=>[s(o(d),{title:"代码编辑器组件"},{default:n(()=>[s(o(c),{labelWidth:100,schemas:p,actionColOptions:{span:24},baseColProps:{span:24},onSubmit:l})]),_:1})]),_:1}))}});export{D as default};
