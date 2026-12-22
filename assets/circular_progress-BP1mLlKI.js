import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,C as r,dt as i,w as a}from"./iframe-CY2KsKkg.js";import{i as o,n as s,r as c,t as l}from"./emotion-styled.browser.esm-CVUs5DXm.js";var u,d,f,p,m,h,g,_,v,y;function b(){return(b=t((()=>{u=e(n(),1),c(),r(),l(),d=i(),f=a`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,p=a`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }
  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
  }
`,m=s(`div`,{shouldForwardProp:e=>o(e)&&e!==`color`})(e=>({label:`CircularProgress`,overflow:`hidden`,position:`relative`,display:`inline-block`,color:`var(--pv-color-${e.color})`,...e.variant===`indeterminate`?{animation:`${f} 1.4s linear infinite`}:{transform:`rotate(-90deg)`},...e.size===`small`&&{height:`calc(var(--pv-size-base) * 3)`,width:`calc(var(--pv-size-base) * 3)`},...e.size===`large`&&{height:`calc(var(--pv-size-base) * 6)`,width:`calc(var(--pv-size-base) * 6)`}})),h=s(`svg`)({display:`block`}),g=s(`circle`)(e=>({stroke:`currentcolor`,strokeDasharray:`80px, 200px`,strokeDashoffset:0,...e.variant===`indeterminate`&&{animation:`${p} 1.4s ease-in-out infinite`}})),_=44,v=4,y=u.forwardRef((e,t)=>{let{size:n=`large`,variant:r=`indeterminate`,value:i=0,color:a=`primary`,...o}=e,s={};if(r===`determinate`){let e=2*Math.PI*20;s.strokeDasharray=e.toFixed(3),s.strokeDashoffset=`${((100-i)/100*e).toFixed(3)}px`}return d.jsx(m,{ref:t,role:`progressbar`,variant:r,size:n,color:a,...o,children:d.jsx(h,{viewBox:`${_/2} ${_/2} ${_} ${_}`,children:d.jsx(g,{cx:_,cy:_,r:20,fill:`none`,strokeWidth:v,style:s,variant:r})})})}),y.displayName=`CircularProgress`})))()}export{b as n,y as t};