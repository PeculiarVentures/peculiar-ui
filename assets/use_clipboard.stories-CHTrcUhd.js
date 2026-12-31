import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{At as t,dt as i}from"./iframe-Cme-EKnJ.js";var e,o;function s(){return(s=n((()=>{e=(a,n)=>{let r=document.createElement(`textarea`);if(r.value=a,document.body.appendChild(r),navigator.userAgent.match(/iPhone|iPad|iPod/i)){let n=document.createRange();r.setAttribute(`contentEditable`,`true`),r.setAttribute(`readOnly`,`true`),n.selectNodeContents(r);let t=window.getSelection();t&&(t.removeAllRanges(),t.addRange(n)),r.setSelectionRange(0,a.length)}else r.select();try{document.execCommand(`copy`),n&&n()}catch(a){console.error(`Fallback copy error:`,a)}document.body.removeChild(r)},o=(a,n)=>{navigator.clipboard?navigator.clipboard.writeText(a).then(n).catch(()=>e(a,n)):e(a,n)}})))()}function c(){let[a,n]=l.useState(!1),r=l.useRef(void 0),t=l.useRef(!1);return l.useEffect(()=>(t.current=!0,()=>{t.current=!1}),[]),{copy:async a=>{try{n(!0),clearTimeout(r.current),r.current=setTimeout(()=>{t&&n(!1)},1500),o(a)}catch{}},isCopied:a}}var l;function u(){return(u=n((()=>{l=a(t(),1),s()})))()}var d=r({Demo:()=>m,__namedExportsOrder:()=>h,default:()=>p}),f,p,m,h;function g(){return(g=n((()=>{u(),f=i(),p={title:`Hooks/useClipboard`,component:c},m=()=>{let{copy:a,isCopied:n}=c();return f.jsx(`button`,{type:`button`,onClick:()=>a(`Text to copy`),children:n?`Copied`:`Click to copy`})},h=[`Demo`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const { copy, isCopied } = useClipboard();

  return (
    <button
      type="button"
      onClick={() => copy('Text to copy')}
    >
      {isCopied ? 'Copied' : 'Click to copy'}
    </button>
  );
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,d as r,m as t};