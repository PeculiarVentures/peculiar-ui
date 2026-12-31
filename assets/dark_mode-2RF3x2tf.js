import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{J as h,Q as e,Z as u,b as i,c,d,dt as s,f,g,m,o,q as a,v}from"./iframe-Cme-EKnJ.js";import{r,t}from"./palette.docs-5JrQL1vC.js";function l(n){let h={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...e(),...n.components};return p.jsxs(p.Fragment,{children:[p.jsx(a,{title:`Customization/Dark mode`}),`
`,p.jsx(h.h1,{id:`dark-mode`,children:`Dark mode`}),`
`,p.jsxs(h.p,{children:[`You can make your application use the dark theme as the default—regardless of the user's preference—by adding mode: 'dark' to the `,p.jsx(h.code,{children:`ThemeProvider`}),`:`]}),`
`,p.jsx(h.pre,{children:p.jsx(h.code,{className:`language-tsx`,children:`import { Button, ThemeProvider } from '@peculiar/react-components';

function App() {
  return (
    <ThemeProvider mode="dark">
      <Button>Action</Button>
    </ThemeProvider>
  );
}
`})}),`
`,p.jsx(h.h2,{id:`colors-dark`,children:`Colors dark`}),`
`,p.jsx(t,{title:`Primary`,colors:m}),`
`,p.jsx(t,{title:`Secondary`,colors:g}),`
`,p.jsx(t,{title:`Wrong`,colors:i}),`
`,p.jsx(t,{title:`Attention`,colors:c}),`
`,p.jsx(t,{title:`Success`,colors:v}),`
`,p.jsx(t,{title:`Grayscale`,colors:d}),`
`,p.jsx(t,{title:`Additional`,colors:o})]})}function _(n={}){let{wrapper:h}={...e(),...n.components};return h?p.jsx(h,{...n,children:p.jsx(l,{...n})}):l(n)}var p;function y(){return(y=n((()=>{p=s(),u(),h(),r(),f()})))()}y();export{_ as default};