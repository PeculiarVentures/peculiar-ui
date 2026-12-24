import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{At as r,dt as i}from"./iframe-CfBfKltr.js";import{n as a,t as o}from"./button-1f1_ONev.js";import{a as s,c,i as l,n as u,o as d,r as f,s as p,t as m}from"./dialog_actions-CX9iBFFN.js";function h(e){return function(){let[t,n]=g.useState(null),r=g.useCallback(e=>{n(e)},[]),i=g.useCallback(()=>{n(null)},[]);return{dialog:t?g.createElement(e,{openParams:t,close:i}):null,open:r}}}var g;function _(){return(_=t((()=>{g=e(r(),1)})))()}var v=n({ConfirmDialog:()=>S,__namedExportsOrder:()=>C,default:()=>b}),y,b,x,S,C;function w(){return(w=t((()=>{a(),c(),d(),l(),u(),_(),y=i(),b={title:`Hooks/createDialog`,component:h},x=h(({openParams:e,close:t})=>y.jsxs(p,{open:!0,onClose:t,children:[y.jsx(s,{children:`Confirm Action`}),y.jsx(f,{children:e.message}),y.jsxs(m,{children:[y.jsx(o,{onClick:t,children:`Cancel`}),y.jsx(o,{variant:`contained`,color:`secondary`,onClick:()=>{e.onConfirm(),t()},children:`Confirm`})]})]})),S=()=>{let e=x();return y.jsxs(y.Fragment,{children:[y.jsx(o,{onClick:()=>{e.open({message:`Are you sure you want to proceed with this action?`,onConfirm:()=>{console.log(`Action confirmed!`)}})},children:`Open Confirm Dialog`}),e.dialog]})},C=[`ConfirmDialog`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => {
  const confirmDialog = useConfirmDialog();

  return (
    <>
      <Button
        onClick={() => {
          confirmDialog.open({
            message: 'Are you sure you want to proceed with this action?',
            onConfirm: () => {
              console.log('Action confirmed!');
            },
          });
        }}
      >
        Open Confirm Dialog
      </Button>
      {confirmDialog.dialog}
    </>
  );
}`,...S.parameters?.docs?.source}}}})))()}export{v as n,w as r,S as t};