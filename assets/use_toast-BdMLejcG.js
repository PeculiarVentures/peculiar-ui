import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,Q as n,V as r,Z as i,dt as a,q as o}from"./iframe-CfBfKltr.js";import{n as s,r as c,t as l}from"./use_toast.stories-CZ6zxPIL.js";function u(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...n(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:c}),`
`,f.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,f.jsxs(t.p,{children:[`The `,f.jsx(t.code,{children:`useToast`}),` hook is a React hook that allows components to easily display toast notifications. It provides a simple interface to add toast notifications with customizable messages, variants, and options like enabling/disabling icons and making the toast closable.`]}),`
`,f.jsxs(t.p,{children:[f.jsx(t.strong,{children:`Warning`}),`: Make sure to include `,f.jsx(t.code,{children:`ToastProvider`}),` at the root of your component tree to enable toast notifications throughout your application.`]}),`
`,f.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-jsx`,children:`import { useToast, ToastProvider } from '@peculiar/react-components';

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
`,f.jsx(t.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(r,{of:l})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),i(),t(),s()})))()}p();export{d as default};