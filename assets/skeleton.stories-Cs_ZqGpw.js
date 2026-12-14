import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-pByjoP3I.js";import{t as r}from"./jsx-runtime-BG4KOiPz.js";import{n as i,t as a}from"./emotion-styled.browser.esm-Bx2pn3dQ.js";import{n as o,t as s}from"./box-CZOKvLP4.js";import{C as c,w as l}from"./iframe-DNflvKxR.js";var u,d,f,p,m,h;function g(){return(g=t((()=>{u=e(n(),1),c(),a(),o(),d=r(),f=/^(as|height|width|variant)$/,p=l`
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
  100% {
    opacity: 1;
  }
`,m=i(s,{shouldForwardProp:e=>!f.test(e)})(e=>({display:`block`,height:`1.2em`,animation:`${p} 1.5s ease-in-out 0.5s infinite`,...e.variant===`text`&&{marginTop:0,marginBottom:0,height:`auto`,transformOrigin:`0 55%`,transform:`scale(1, 0.60)`,borderRadius:`4px`,"&:empty:before":{content:`"\\00a0"`}},...e.variant===`circle`&&{borderRadius:`50%`},...e.children&&{"& > *":{visibility:`hidden`},...!e.width&&{maxWidth:`fit-content`},...!e.height&&{height:`auto`}},...e.height&&{height:e.height},...e.width&&{width:e.width}})),h=u.forwardRef((e,t)=>{let{children:n,variant:r=`text`,background:i=`gray-4`,...a}=e;return(0,d.jsx)(m,{ref:t,variant:r,background:i,...a,children:n})}),h.displayName=`Skeleton`})))()}var _,v,y;function b(){return(b=t((()=>{g(),_={title:`Components/Skeleton`,component:h,tags:[`autodocs`],argTypes:{children:{control:!1},component:{control:!1}}},v={},y=[`Playground`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Playground,y as __namedExportsOrder,_ as default};