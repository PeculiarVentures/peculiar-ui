import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{J as l,Q as e,V as c,Z as i,dt as a,q as o}from"./iframe-Cme-EKnJ.js";import{n as s,r,t}from"./use_mount.stories-Cu01W4kZ.js";function u(n){let l={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...e(),...n.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:r}),`
`,f.jsx(l.h2,{id:`overview`,children:`Overview`}),`
`,f.jsx(l.p,{children:`React hook that runs a callback only once when the component mounts.`}),`
`,f.jsx(l.h2,{id:`usage`,children:`Usage`}),`
`,f.jsx(l.pre,{children:f.jsx(l.code,{className:`language-jsx`,children:`import { useMount } from '@peculiar/react-components';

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
`,f.jsx(l.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(c,{of:t})]})}function d(n={}){let{wrapper:l}={...e(),...n.components};return l?f.jsx(l,{...n,children:f.jsx(u,{...n})}):u(n)}var f;function p(){return(p=n((()=>{f=a(),i(),l(),s()})))()}p();export{d as default};