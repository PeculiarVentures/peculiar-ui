import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,C as r,dt as i,w as a}from"./iframe-BLDq1K0t.js";import{n as o,t as s}from"./emotion-styled.browser.esm-D6mkdy54.js";import{n as c,t as l}from"./box-CceCivA0.js";var u,d,f,p,m,h;function g(){return(g=t((()=>{u=e(n(),1),r(),s(),c(),d=i(),f=/^(as|height|width|variant)$/,p=a`
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
  100% {
    opacity: 1;
  }
`,m=o(l,{shouldForwardProp:e=>!f.test(e)})(e=>({display:`block`,height:`1.2em`,animation:`${p} 1.5s ease-in-out 0.5s infinite`,...e.variant===`text`&&{marginTop:0,marginBottom:0,height:`auto`,transformOrigin:`0 55%`,transform:`scale(1, 0.60)`,borderRadius:`4px`,"&:empty:before":{content:`"\\00a0"`}},...e.variant===`circle`&&{borderRadius:`50%`},...e.children&&{"& > *":{visibility:`hidden`},...!e.width&&{maxWidth:`fit-content`},...!e.height&&{height:`auto`}},...e.height&&{height:e.height},...e.width&&{width:e.width}})),h=u.forwardRef((e,t)=>{let{children:n,variant:r=`text`,background:i=`gray-4`,...a}=e;return d.jsx(m,{ref:t,variant:r,background:i,...a,children:n})}),h.displayName=`Skeleton`})))()}var _,v,y;function b(){return(b=t((()=>{g(),_={title:`Components/Skeleton`,component:h,tags:[`autodocs`],argTypes:{children:{control:!1},component:{control:!1}}},v={},y=[`Playground`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Playground,y as __namedExportsOrder,_ as default};