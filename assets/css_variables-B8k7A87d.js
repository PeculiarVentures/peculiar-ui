import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,Q as n,Z as r,dt as i,q as a}from"./iframe-CY2KsKkg.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Customization/CSS Variables`}),`
`,c.jsx(t.h1,{id:`css-variables`,children:`CSS Variables`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@peculiar/react-components`}),` now converts theme tokens (colors, font sizes, etc) to CSS Custom Properties (also known as "CSS variables").`]}),`
`,c.jsx(t.p,{children:`CSS variables are now supported in all modern browsers, and we think they are useful to:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`avoid prop interpolations;`}),`
`,c.jsxs(t.li,{children:[`avoid classname regeneration from `,c.jsx(t.a,{href:`https://emotion.sh/docs/introduction`,rel:`nofollow`,children:`emotion`}),`;`]}),`
`,c.jsx(t.li,{children:`reduce runtime evaluation of token values in Theme context;`}),`
`,c.jsx(t.li,{children:`use theme token outside components (embedded forms, markdown content, etc.)`}),`
`]}),`
`,c.jsx(t.h2,{id:`converting-theme-tokens-to-css-variables`,children:`Converting theme tokens to CSS variables`}),`
`,c.jsxs(t.p,{children:[`By default, `,c.jsx(t.code,{children:`ThemeProvider`}),` converts theme tokens defined in your theme (or our default theme) to CSS variables internally so you don't have to.`]}),`
`,c.jsx(t.p,{children:`Given a theme object that looks like this:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`const theme = {
  color: {
    black: '#293033',
    primary: '#5ebc54',
  },
  text: {
    h1: {
      size: '30px',
    },
  },
};
`})}),`
`,c.jsxs(t.p,{children:[`When you pass this theme to the `,c.jsx(t.code,{children:`ThemeProvider`}),`, we'll automatically generate CSS variables that look like:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`html {
  --pv-color-black: #293033;
  --pv-color-primary: #5ebc54;
  --pv-text-h1-size: 30px;
}
`})}),`
`,c.jsx(t.h2,{id:`styling-non-peculiar-components`,children:`Styling non-peculiar components`}),`
`,c.jsx(t.p,{children:`You can write custom CSS to style the components`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`.button-custom {
  background-color: var(--pv-color-primary);
}
`})}),`
`,c.jsx(t.h2,{id:`attaching-the-css-variables`,children:`Attaching the CSS variables`}),`
`,c.jsxs(t.p,{children:[`By default, `,c.jsx(t.code,{children:`ThemeProvider`}),` attaches the generated CSS variables to the `,c.jsx(t.code,{children:`html, ::backdrop`}),` element.`]}),`
`,c.jsxs(t.p,{children:[`To change the root element, pass the `,c.jsx(t.code,{children:`cssVarsRoot`}),` prop to `,c.jsx(t.code,{children:`ThemeProvider`}),` and set its value to the css selector of the element you want.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`<ThemeProvider cssVarsRoot="#app">
  <App />
</ThemeProvider>
`})})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=i(),r(),t()})))()}l();export{s as default};