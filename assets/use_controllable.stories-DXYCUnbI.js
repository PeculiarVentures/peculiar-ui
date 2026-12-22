import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{dt as n}from"./iframe-CY2KsKkg.js";import{n as r,t as i}from"./use_controllable-DgIdOH_y.js";var a=t({Demo:()=>c,__namedExportsOrder:()=>l,default:()=>s}),o,s,c,l;function u(){return(u=e((()=>{i(),o=n(),s={title:`Hooks/useControllableState`,component:r},c=()=>{let[e,t]=r({defaultValue:40});return o.jsxs(`div`,{children:[o.jsx(`button`,{type:`button`,onClick:()=>t(e+1),children:`+`}),o.jsx(`span`,{children:e}),o.jsx(`button`,{type:`button`,onClick:()=>t(e-1),children:`-`})]})},l=[`Demo`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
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