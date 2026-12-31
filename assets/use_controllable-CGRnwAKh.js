import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{J as l,Q as e,V as c,Z as i,dt as a,q as o}from"./iframe-Cme-EKnJ.js";import{n as s,r,t}from"./use_controllable.stories-Do7Q4bZn.js";function u(n){let l={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...e(),...n.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:r}),`
`,f.jsx(l.h2,{id:`overview`,children:`Overview`}),`
`,f.jsx(l.p,{children:`React hook that allows any component handle controlled and uncontrolled modes, and provide control over its internal state.`}),`
`,f.jsx(l.h2,{id:`usage`,children:`Usage`}),`
`,f.jsx(l.pre,{children:f.jsx(l.code,{className:`language-jsx`,children:`import { useControllableState } from '@peculiar/react-components';

export const Demo = () => {
  const [value, setValue] = useControllableState({ defaultValue: 40 });

  return (
    <div>
      <button
        onClick={() => setValue(value + 1)}
        type="button"
      >
        +
      </button>
      <span>{value}</span>
      <button
        onClick={() => setValue(value - 1)}
        type="button"
      >
        -
      </button>
    </div>
  );
};
`})}),`
`,f.jsx(l.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(c,{of:t})]})}function d(n={}){let{wrapper:l}={...e(),...n.components};return l?f.jsx(l,{...n,children:f.jsx(u,{...n})}):u(n)}var f;function p(){return(p=n((()=>{f=a(),i(),l(),s()})))()}p();export{d as default};