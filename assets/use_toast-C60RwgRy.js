import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,u as r}from"./blocks-HPav_CT2.js";import{t as i}from"./jsx-runtime-BG4KOiPz.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{n as s,r as c,t as l}from"./use_toast.stories-mI_FNoOH.js";function u(e){let r={code:`code`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(t,{of:c}),`
`,(0,f.jsx)(r.h2,{id:`overview`,children:`Overview`}),`
`,(0,f.jsxs)(r.p,{children:[`The `,(0,f.jsx)(r.code,{children:`useToast`}),` hook is a React hook that allows components to easily display toast notifications. It provides a simple interface to add toast notifications with customizable messages, variants, and options like enabling/disabling icons and making the toast closable.`]}),`
`,(0,f.jsxs)(r.p,{children:[(0,f.jsx)(r.strong,{children:`Warning`}),`: Make sure to include `,(0,f.jsx)(r.code,{children:`ToastProvider`}),` at the root of your component tree to enable toast notifications throughout your application.`]}),`
`,(0,f.jsx)(r.h2,{id:`usage`,children:`Usage`}),`
`,(0,f.jsx)(r.pre,{children:(0,f.jsx)(r.code,{className:`language-jsx`,children:`import { useToast, ToastProvider } from '@peculiar/react-components';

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
`,(0,f.jsx)(r.h2,{id:`demo`,children:`Demo`}),`
`,(0,f.jsx)(n,{of:l})]})}function d(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=i(),o(),r(),s()})))()}p();export{d as default};