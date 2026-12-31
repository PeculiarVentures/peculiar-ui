import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{At as d,dt as l}from"./iframe-Cme-EKnJ.js";import{n as e,t}from"./button-BlF4kZgQ.js";import{a as p,c,i,n as u,o,r as f,s,t as m}from"./dialog_actions-IDyafrV5.js";function h(a){return function(){let[n,r]=g.useState(null),d=g.useCallback(a=>{r(a)},[]),l=g.useCallback(()=>{r(null)},[]);return{dialog:n?g.createElement(a,{openParams:n,close:l}):null,open:d}}}var g;function _(){return(_=n((()=>{g=a(d(),1)})))()}var v=r({ConfirmDialog:()=>S,__namedExportsOrder:()=>C,default:()=>b}),y,b,x,S,C;function w(){return(w=n((()=>{e(),c(),o(),i(),u(),_(),y=l(),b={title:`Hooks/createDialog`,component:h},x=h(({openParams:a,close:n})=>y.jsxs(s,{open:!0,onClose:n,children:[y.jsx(p,{children:`Confirm Action`}),y.jsx(f,{children:a.message}),y.jsxs(m,{children:[y.jsx(t,{onClick:n,children:`Cancel`}),y.jsx(t,{variant:`contained`,color:`secondary`,onClick:()=>{a.onConfirm(),n()},children:`Confirm`})]})]})),S=()=>{let a=x();return y.jsxs(y.Fragment,{children:[y.jsx(t,{onClick:()=>{a.open({message:`Are you sure you want to proceed with this action?`,onConfirm:()=>{console.log(`Action confirmed!`)}})},children:`Open Confirm Dialog`}),a.dialog]})},C=[`ConfirmDialog`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => {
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