import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{dt as e}from"./iframe-Cme-EKnJ.js";import{n as i,t}from"./use_controllable-CYEYB4HX.js";var a=r({Demo:()=>c,__namedExportsOrder:()=>l,default:()=>s}),o,s,c,l;function u(){return(u=n((()=>{t(),o=e(),s={title:`Hooks/useControllableState`,component:i},c=()=>{let[n,r]=i({defaultValue:40});return o.jsxs(`div`,{children:[o.jsx(`button`,{type:`button`,onClick:()=>r(n+1),children:`+`}),o.jsx(`span`,{children:n}),o.jsx(`button`,{type:`button`,onClick:()=>r(n-1),children:`-`})]})},l=[`Demo`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
  const [value, setValue] = useControllableState({
    defaultValue: 40,
  });

  return (
    <div>
      <button
        type="button"
        onClick={() => setValue(value + 1)}
      >
        +
      </button>
      <span>{value}</span>
      <button
        type="button"
        onClick={() => setValue(value - 1)}
      >
        -
      </button>
    </div>
  );
}`,...c.parameters?.docs?.source}}}})))()}export{u as n,a as r,c as t};