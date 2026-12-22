import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,Q as n,Z as r,b as i,c as a,d as o,dt as s,f as c,g as l,m as u,o as d,q as f,v as p}from"./iframe-CY2KsKkg.js";import{r as m,t as h}from"./palette.docs-BcLQq0ET.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(f,{title:`Customization/Dark mode`}),`
`,v.jsx(t.h1,{id:`dark-mode`,children:`Dark mode`}),`
`,v.jsxs(t.p,{children:[`You can make your application use the dark theme as the default—regardless of the user's preference—by adding mode: 'dark' to the `,v.jsx(t.code,{children:`ThemeProvider`}),`:`]}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-tsx`,children:`import { Button, ThemeProvider } from '@peculiar/react-components';

function App() {
  return (
    <ThemeProvider mode="dark">
      <Button>Action</Button>
    </ThemeProvider>
  );
}
`})}),`
`,v.jsx(t.h2,{id:`colors-dark`,children:`Colors dark`}),`
`,v.jsx(h,{title:`Primary`,colors:u}),`
`,v.jsx(h,{title:`Secondary`,colors:l}),`
`,v.jsx(h,{title:`Wrong`,colors:i}),`
`,v.jsx(h,{title:`Attention`,colors:a}),`
`,v.jsx(h,{title:`Success`,colors:p}),`
`,v.jsx(h,{title:`Grayscale`,colors:o}),`
`,v.jsx(h,{title:`Additional`,colors:d})]})}function _(e={}){let{wrapper:t}={...n(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=s(),r(),t(),m(),c()})))()}y();export{_ as default};