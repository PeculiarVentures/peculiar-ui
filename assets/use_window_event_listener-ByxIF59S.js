import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,n,u as r}from"./blocks-HPav_CT2.js";import{t as i}from"./jsx-runtime-BG4KOiPz.js";import{i as a,r as o}from"./react-Bg8UoiFE.js";import{n as s,r as c,t as l}from"./use_window_event_listener.stories-DwVD1EfN.js";function u(e){let r={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...a(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(t,{of:c}),`
`,(0,f.jsx)(r.h2,{id:`overview`,children:`Overview`}),`
`,(0,f.jsx)(r.p,{children:`React hook that enables you to add event listeners to a window element within a React component.`}),`
`,(0,f.jsx)(r.h2,{id:`usage`,children:`Usage`}),`
`,(0,f.jsx)(r.pre,{children:(0,f.jsx)(r.code,{className:`language-jsx`,children:`import { useWindowEventListener } from '@peculiar/react-components';

export const Demo = () => {
  const [count, setCount] = React.useState(0);

  const handleWindowClick = () => {
    setCount((prevState) => prevState + 1);
  };

  useWindowEventListener('click', handleWindowClick);

  return (
    <p>
      Click window count: &nbsp;
      {count}
    </p>
  );
};
`})}),`
`,(0,f.jsx)(r.h2,{id:`demo`,children:`Demo`}),`
`,(0,f.jsx)(n,{of:l})]})}function d(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=i(),o(),r(),s()})))()}p();export{d as default};