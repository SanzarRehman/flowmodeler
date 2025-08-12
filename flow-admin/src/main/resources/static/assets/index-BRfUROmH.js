import{M as v,a as c}from"./index-CbHqtUUs.js";import{P as h}from"./index-09iBEnnK.js";import{R as k}from"./antd-DV0kXdni.js";import{d as w,f as s,a4 as g,a5 as R,_ as b,a6 as n,$ as u,k as o,G as i,u as r}from"./vue-6-ooaciO.js";import"./entry/index-Bmsw5SJJ.js";import"./index-DVXJL1_i.js";import"./useWindowSizeFn-DlocUAaC.js";import"./onMountedOrActivated-BL4wQGut.js";import"./useContentViewHeight-BoVy6an5.js";const C={class:"mt-2"},j=w({__name:"index",setup(D){const l=s(null),t=s(`
# 标题h1

##### 标题h5

**加粗**
*斜体*
~~删除线~~
[链接](https://github.com/vbenjs/vue-vben-admin)
↓分割线↓

---


* 无序列表1
  * 无序列表1.1

1. 有序列表1
2. 有序列表2

* [ ] 任务列表1
* [x] 任务列表2

> 引用示例

\`\`\`js
// 代码块:
(() => {
  var htmlRoot = document.getElementById('htmlRoot');
  var theme = window.localStorage.getItem('__APP__DARK__MODE__');
  if (htmlRoot && theme) {
    htmlRoot.setAttribute('data-theme', theme);
    theme = htmlRoot = null;
  }
})();
\`\`\`

| 表格 | 示例 | 🎉️ |
| --- | --- | --- |
| 1 | 2 | 3 |
| 4 | 5 | 6 |
`);function d(){const a=r(l);if(!a)return;a.getVditor().setTheme("dark","dark","dracula")}function f(a){t.value=a}function p(){t.value=""}return(a,e)=>{const m=g("a-button");return b(),R(r(h),{title:"MarkDown组件示例"},{default:n(()=>[u("div",null,[o(m,{onClick:d,class:"mb-2",type:"primary"},{default:n(()=>e[1]||(e[1]=[i(" 黑暗主题 ",-1)])),_:1,__:[1]}),o(m,{onClick:p,class:"mb-2",type:"default"},{default:n(()=>e[2]||(e[2]=[i(" 清空内容 ",-1)])),_:1,__:[2]}),o(r(v),{value:t.value,"onUpdate:value":e[0]||(e[0]=_=>t.value=_),onChange:f,ref_key:"markDownRef",ref:l,placeholder:"这是占位文本"},null,8,["value"])]),u("div",C,[o(r(k),{title:"Markdown Viewer 组件演示"},{default:n(()=>[o(r(c),{value:t.value},null,8,["value"])]),_:1})])]),_:1})}}});export{j as default};
