import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,u as r}from"./blocks-HPav_CT2.js";import{t as i}from"./jsx-runtime-BG4KOiPz.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{n as s,r as c,t as l}from"./use_debounce_callback.stories-kuE20y1s.js";function u(e){let r={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...a(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(t,{of:c}),`
`,(0,f.jsx)(r.h2,{id:`overview`,children:`Overview`}),`
`,(0,f.jsxs)(r.p,{children:[`React hook that makes passed function debounced, otherwise acts like `,(0,f.jsx)(r.code,{children:`useCallback`}),`.`]}),`
`,(0,f.jsx)(r.h2,{id:`usage`,children:`Usage`}),`
`,(0,f.jsx)(r.pre,{children:(0,f.jsx)(r.code,{className:`language-jsx`,children:`import { useDebounceCallback } from '@peculiar/react-components';

export const Demo = () => {
  const [value, setValue] = React.useState('');
  const setValueDebounced = useDebounceCallback(setValue, 300);

  return (
    <>
      <p>Below state will update 300ms after last change.</p>
      <p>The input&apos;s value is: {value}</p>
      <input
        type="text"
        onChange={(event) => {
          setValueDebounced(event.target.value);
        }}
      />
    </>
  );
};
`})}),`
`,(0,f.jsx)(r.h2,{id:`demo`,children:`Demo`}),`
`,(0,f.jsx)(n,{of:l})]})}function d(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=i(),o(),r(),s()})))()}p();export{d as default};