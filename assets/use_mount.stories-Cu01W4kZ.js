import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{At as t,dt as i}from"./iframe-Cme-EKnJ.js";function e(a){o.useEffect(a,[])}var o;function s(){return(s=n((()=>{o=a(t(),1)})))()}var c=r({Demo:()=>p,__namedExportsOrder:()=>m,default:()=>f});function l(){return e(()=>{alert(`I have been mounted`)}),d.jsx(`div`,{})}var u,d,f,p,m;function h(){return(h=n((()=>{u=t(),s(),d=i(),f={title:`Hooks/useMount`,component:e},p=()=>{let[a,n]=u.useState(!1);return d.jsxs(`div`,{children:[d.jsx(`button`,{type:`button`,onClick:()=>n(a=>!a),children:a?`Mounted`:`UnMounted`}),a?d.jsx(l,{}):null]})},m=[`Demo`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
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