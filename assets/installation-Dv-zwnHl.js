import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,Q as e,Z as r,dt as i,q as a}from"./iframe-Cme-EKnJ.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,...e(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Installation`}),`
`,c.jsx(t.h1,{id:`installation`,children:`Installation`}),`
`,c.jsxs(t.p,{children:[`To install `,c.jsx(t.code,{children:`@peculiar/react-components`}),` in your project, you will need to run the
following command using `,c.jsx(t.a,{href:`https://www.npmjs.com/`,rel:`nofollow`,children:`npm`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @peculiar/react-components
`})}),`
`,c.jsxs(t.p,{children:[`If you prefer `,c.jsx(t.a,{href:`https://yarnpkg.com/en/`,rel:`nofollow`,children:`Yarn`}),`, use the following command instead:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`yarn add @peculiar/react-components
`})}),`
`,c.jsxs(t.p,{children:[`After installing, you need to set up the ThemeProvider at the root of your application. This can be either in your `,c.jsx(t.code,{children:`index.jsx`}),`, `,c.jsx(t.code,{children:`index.tsx`}),` or `,c.jsx(t.code,{children:`App.jsx`}),` depending on the framework you use.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { Button, ThemeProvider } from '@peculiar/react-components';

function App() {
  return (
    <ThemeProvider>
      <Button>Action</Button>
    </ThemeProvider>
  );
}
`})})]})}function s(n={}){let{wrapper:t}={...e(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=i(),r(),t()})))()}l();export{s as default};