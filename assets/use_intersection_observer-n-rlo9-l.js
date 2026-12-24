import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,Q as n,V as r,Z as i,dt as a,q as o}from"./iframe-CfBfKltr.js";import{n as s,r as c,t as l}from"./use_intersection_observer.stories-CSk-PjNd.js";function u(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:c}),`
`,f.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,f.jsx(t.p,{children:`React hook detects visibility of a component on the viewport using the natively present in the browser.`}),`
`,f.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-jsx`,children:`import { useIntersectionObserver } from '@peculiar/react-components';

const Section = (props: { title: string }) => {
  const { title } = props;
  const [refIntersecting, { isIntersecting }] = useIntersectionObserver();

  console.log(\`Render Section \${title}\`, { isIntersecting });

  return (
    <div
      ref={refIntersecting}
      style={{
        height: '20vh',
        display: 'flex',
        border: '1px dashed #000',
        fontSize: '2rem',
      }}
    >
      <div style={{ margin: 'auto' }}>
        {title}
      </div>
    </div>
  );
};

export const Demo = () => (
  Array.from({ length: 5 }).map((_, index) => (
    <Section
      key={index}
      title={\`\${index + 1}\`}
    />
  ))
);
`})}),`
`,f.jsx(t.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(r,{of:l,sourceState:`none`})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),i(),t(),s()})))()}p();export{d as default};