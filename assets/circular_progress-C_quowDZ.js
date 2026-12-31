import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{At as l,C as c,dt as o,w as e}from"./iframe-Cme-EKnJ.js";import{i,n as s,r,t}from"./emotion-styled.browser.esm-B9T5VP06.js";var u,d,f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{u=a(l(),1),r(),c(),t(),d=o(),f=e`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,p=e`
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
`,m=s(`div`,{shouldForwardProp:a=>i(a)&&a!==`color`})(a=>({label:`CircularProgress`,overflow:`hidden`,position:`relative`,display:`inline-block`,color:`var(--pv-color-${a.color})`,...a.variant===`indeterminate`?{animation:`${f} 1.4s linear infinite`}:{transform:`rotate(-90deg)`},...a.size===`small`&&{height:`calc(var(--pv-size-base) * 3)`,width:`calc(var(--pv-size-base) * 3)`},...a.size===`large`&&{height:`calc(var(--pv-size-base) * 6)`,width:`calc(var(--pv-size-base) * 6)`}})),h=s(`svg`)({display:`block`}),g=s(`circle`)(a=>({stroke:`currentcolor`,strokeDasharray:`80px, 200px`,strokeDashoffset:0,...a.variant===`indeterminate`&&{animation:`${p} 1.4s ease-in-out infinite`}})),_=44,v=4,y=u.forwardRef((a,n)=>{let{size:l=`large`,variant:c=`indeterminate`,value:o=0,color:e=`primary`,...i}=a,s={};if(c===`determinate`){let a=2*Math.PI*20;s.strokeDasharray=a.toFixed(3),s.strokeDashoffset=`${((100-o)/100*a).toFixed(3)}px`}return d.jsx(m,{ref:n,role:`progressbar`,variant:c,size:l,color:e,...i,children:d.jsx(h,{viewBox:`${_/2} ${_/2} ${_} ${_}`,children:d.jsx(g,{cx:_,cy:_,r:20,fill:`none`,strokeWidth:v,style:s,variant:c})})})}),y.displayName=`CircularProgress`})))()}export{b as n,y as t};