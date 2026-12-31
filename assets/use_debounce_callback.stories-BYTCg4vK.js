import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{At as t,dt as i}from"./iframe-Cme-EKnJ.js";function e(a,n=300,r=!1){let t=o.useRef(void 0),i=()=>{t.current&&=(clearTimeout(t.current),void 0)},e=(...r)=>{i(),t.current=setTimeout(()=>a(...r),n)};return e.clear=()=>{i()},o.useEffect(()=>r?i:void 0,[r]),e}var o;function s(){return(s=n((()=>{o=a(t(),1)})))()}var c=r({Demo:()=>f,__namedExportsOrder:()=>p,default:()=>d}),l,u,d,f,p;function m(){return(m=n((()=>{l=a(t(),1),s(),u=i(),d={title:`Hooks/useDebounceCallback`,component:e},f=()=>{let[a,n]=l.useState(``),r=e(n,300);return u.jsxs(u.Fragment,{children:[u.jsx(`p`,{children:`Below state will update 300ms after last change.`}),u.jsxs(`p`,{children:[`The input's value is: `,a]}),u.jsx(`input`,{type:`text`,onChange:a=>{r(a.target.value)}})]})},p=[`Demo`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => {
  const [value, setValue] = React.useState('');
  const setValueDebounced = useDebounceCallback(setValue, 300);

  return (
    <>
      <p>Below state will update 300ms after last change.</p>
      <p>The input&apos;s value is: {value}</p>
      <input
        type="text"
        onChange={(event) => {
          setValueDebounced(event.target.value);
        }}
      />
    </>
  );
}`,...f.parameters?.docs?.source}}}})))()}export{m as n,c as r,f as t};