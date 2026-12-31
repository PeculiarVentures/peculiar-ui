import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{At as t,dt as i}from"./iframe-Cme-EKnJ.js";var e,o;function s(){return(s=n((()=>{e=a(t(),1),o=(a,n,r,t=!0)=>{e.useEffect(()=>{if(window.addEventListener(a,n),t)return()=>{window.removeEventListener(a,n)}},r)}})))()}var c=r({Demo:()=>f,__namedExportsOrder:()=>p,default:()=>d}),l,u,d,f,p;function m(){return(m=n((()=>{l=a(t(),1),s(),u=i(),d={title:`Hooks/useWindowEventListener`,component:o},f=()=>{let[a,n]=l.useState(0);return o(`click`,()=>{n(a=>a+1)}),u.jsxs(`p`,{children:[`Click window count: \xA0`,a]})},p=[`Demo`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => {
  const [count, setCount] = React.useState(0);

  const handleWindowClick = () => {
    setCount((prevState) => prevState + 1);
  };

  useWindowEventListener('click', handleWindowClick);

  return (
    <p>
      Click window count: &nbsp;
      {count}
    </p>
  );
}`,...f.parameters?.docs?.source}}}})))()}export{m as n,c as r,f as t};