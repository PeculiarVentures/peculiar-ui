import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{At as s,C as r,dt as i,w as e}from"./iframe-Cme-EKnJ.js";import{n as o,t}from"./emotion-styled.browser.esm-B9T5VP06.js";import{n as c,t as l}from"./box-D4PfSpg4.js";var u,d,f,p,m,h;function g(){return(g=n((()=>{u=a(s(),1),r(),t(),c(),d=i(),f=/^(as|height|width|variant)$/,p=e`
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
  100% {
    opacity: 1;
  }
`,m=o(l,{shouldForwardProp:a=>!f.test(a)})(a=>({display:`block`,height:`1.2em`,animation:`${p} 1.5s ease-in-out 0.5s infinite`,...a.variant===`text`&&{marginTop:0,marginBottom:0,height:`auto`,transformOrigin:`0 55%`,transform:`scale(1, 0.60)`,borderRadius:`4px`,"&:empty:before":{content:`"\\00a0"`}},...a.variant===`circle`&&{borderRadius:`50%`},...a.children&&{"& > *":{visibility:`hidden`},...!a.width&&{maxWidth:`fit-content`},...!a.height&&{height:`auto`}},...a.height&&{height:a.height},...a.width&&{width:a.width}})),h=u.forwardRef((a,n)=>{let{children:s,variant:r=`text`,background:i=`gray-4`,...e}=a;return d.jsx(m,{ref:n,variant:r,background:i,...e,children:s})}),h.displayName=`Skeleton`})))()}var _,v,y;function b(){return(b=n((()=>{g(),_={title:`Components/Skeleton`,component:h,tags:[`autodocs`],argTypes:{children:{control:!1},component:{control:!1}}},v={},y=[`Playground`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Playground,y as __namedExportsOrder,_ as default};