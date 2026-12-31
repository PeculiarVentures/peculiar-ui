import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{J as l,Q as e,V as c,Z as i,dt as a,q as o}from"./iframe-Cme-EKnJ.js";import{n as s,r,t}from"./use_debounce_callback.stories-BYTCg4vK.js";function u(n){let l={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...e(),...n.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:r}),`
`,f.jsx(l.h2,{id:`overview`,children:`Overview`}),`
`,f.jsxs(l.p,{children:[`React hook that makes passed function debounced, otherwise acts like `,f.jsx(l.code,{children:`useCallback`}),`.`]}),`
`,f.jsx(l.h2,{id:`usage`,children:`Usage`}),`
`,f.jsx(l.pre,{children:f.jsx(l.code,{className:`language-jsx`,children:`import { useDebounceCallback } from '@peculiar/react-components';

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
`,f.jsx(l.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(c,{of:t})]})}function d(n={}){let{wrapper:l}={...e(),...n.components};return l?f.jsx(l,{...n,children:f.jsx(u,{...n})}):u(n)}var f;function p(){return(p=n((()=>{f=a(),i(),l(),s()})))()}p();export{d as default};