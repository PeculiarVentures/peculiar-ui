import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{At as r,dt as i}from"./iframe-CY2KsKkg.js";function a(e){o.useEffect(e,[])}var o;function s(){return(s=t((()=>{o=e(r(),1)})))()}var c=n({Demo:()=>p,__namedExportsOrder:()=>m,default:()=>f});function l(){return a(()=>{alert(`I have been mounted`)}),d.jsx(`div`,{})}var u,d,f,p,m;function h(){return(h=t((()=>{u=r(),s(),d=i(),f={title:`Hooks/useMount`,component:a},p=()=>{let[e,t]=u.useState(!1);return d.jsxs(`div`,{children:[d.jsx(`button`,{type:`button`,onClick:()=>t(e=>!e),children:e?`Mounted`:`UnMounted`}),e?d.jsx(l,{}):null]})},m=[`Demo`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const [mounted, setMounted] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setMounted((b) => !b)}
      >
        {mounted ? 'Mounted' : 'UnMounted'}
      </button>
      {mounted ? <Child /> : null}
    </div>
  );
}`,...p.parameters?.docs?.source}}}})))()}export{h as n,c as r,p as t};