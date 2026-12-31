import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{J as l,Q as e,V as c,Z as i,dt as a,q as o}from"./iframe-Cme-EKnJ.js";import{n as s,r,t}from"./use_toast.stories-yZYTynXK.js";function u(n){let l={code:`code`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...e(),...n.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:r}),`
`,f.jsx(l.h2,{id:`overview`,children:`Overview`}),`
`,f.jsxs(l.p,{children:[`The `,f.jsx(l.code,{children:`useToast`}),` hook is a React hook that allows components to easily display toast notifications. It provides a simple interface to add toast notifications with customizable messages, variants, and options like enabling/disabling icons and making the toast closable.`]}),`
`,f.jsxs(l.p,{children:[f.jsx(l.strong,{children:`Warning`}),`: Make sure to include `,f.jsx(l.code,{children:`ToastProvider`}),` at the root of your component tree to enable toast notifications throughout your application.`]}),`
`,f.jsx(l.h2,{id:`usage`,children:`Usage`}),`
`,f.jsx(l.pre,{children:f.jsx(l.code,{className:`language-jsx`,children:`import { useToast, ToastProvider } from '@peculiar/react-components';

const ToastStatuses = () => {
  const { addToast, removeAllToasts } = useToast();
  const statuses = ['success', 'wrong', 'attention', 'pending'];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'baseline',
        gap: 10,
      }}
    >
      {statuses.map((status) => (
        <button
          key={status}
          type="button"
          onClick={() => {
            addToast({
              message: \`\${status} toast\`,
              variant: status,
              disableIcon: false,
              isClosable: true,
            });
          }}
        >
          Show {status} toast
        </button>
      ))}
      <button
        type="button"
        onClick={removeAllToasts}
      >
        Remove all toasts
      </button>
    </div>
  );
};

export const Demo = () => (
  <ToastProvider maxToasts={4}>
    <ToastStatuses />
  </ToastProvider>
);
`})}),`
`,f.jsx(l.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(c,{of:t})]})}function d(n={}){let{wrapper:l}={...e(),...n.components};return l?f.jsx(l,{...n,children:f.jsx(u,{...n})}):u(n)}var f;function p(){return(p=n((()=>{f=a(),i(),l(),s()})))()}p();export{d as default};