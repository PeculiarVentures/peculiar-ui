import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,Q as n,V as r,Z as i,dt as a,q as o}from"./iframe-CfBfKltr.js";import{n as s,r as c,t as l}from"./use_clipboard.stories-GsUgHgrg.js";function u(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:c}),`
`,f.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,f.jsx(t.p,{children:`React hook that provides copy to clipboard functionality.`}),`
`,f.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-jsx`,children:`import { useClipboard } from '@peculiar/react-components';

export const Demo = () => {
  const { copy, isCopied } = useClipboard();

  return (
    <button
      type="button"
      onClick={() => copy('Text to copy')}
    >
      {isCopied ? 'Copied' : 'Click to copy'}
    </button>
  );
};
`})}),`
`,f.jsx(t.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(r,{of:l})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),i(),t(),s()})))()}p();export{d as default};