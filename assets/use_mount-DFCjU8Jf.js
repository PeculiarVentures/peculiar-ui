import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,Q as n,V as r,Z as i,dt as a,q as o}from"./iframe-BLDq1K0t.js";import{n as s,r as c,t as l}from"./use_mount.stories-DOulfjVd.js";function u(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:c}),`
`,f.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,f.jsx(t.p,{children:`React hook that runs a callback only once when the component mounts.`}),`
`,f.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-jsx`,children:`import { useMount } from '@peculiar/react-components';

function Child() {
  useMount(() => {
    alert('I have been mounted');
  });

  return <div></div>;
}

export const Demo = () => {
  const [mounted, setMounted] = useState(false);

  return (
    <div>
      <button onClick={() => setMounted((b) => !b)}>{mounted ? 'Mounted' : 'UnMounted'}</button>

      {mounted ? <Child /> : null}
    </div>
  );
};
`})}),`
`,f.jsx(t.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(r,{of:l})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),i(),t(),s()})))()}p();export{d as default};