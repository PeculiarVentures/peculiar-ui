import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-BG4KOiPz.js";import{n,t as r}from"./text_field-Cr2dt6hO.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i=t(),a={title:`Components/TextField`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Text fields let users enter and edit text.`}}},args:{placeholder:`Placeholder`},argTypes:{inputProps:{control:!1},inputRef:{control:!1},onChange:{control:!1}}},o={},s=()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{defaultValue:`Hello World`,required:!0,label:`Required`}),(0,i.jsx)(r,{defaultValue:`Hello World`,type:`password`,label:`Password`}),(0,i.jsx)(r,{type:`number`,label:`Number`}),(0,i.jsx)(r,{defaultValue:`Hello World`,readOnly:!0,label:`Read Only`}),(0,i.jsx)(r,{defaultValue:`Hello World`,disabled:!0,label:`Disabled`})]}),c=()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{size:`small`,defaultValue:`Small`,placeholder:`Size`}),(0,i.jsx)(r,{size:`medium`,defaultValue:`Medium`,placeholder:`Size`}),(0,i.jsx)(r,{size:`large`,defaultValue:`Large`,placeholder:`Size`})]}),l=()=>(0,i.jsx)(r,{placeholder:`Color`,defaultValue:`Secondary`}),u=()=>(0,i.jsx)(r,{error:!0,errorText:`Incorrect entry.`,placeholder:`Error`,defaultValue:`Hello World`}),d=[`Playground`,`FormProps`,`Sizes`,`Color`,`Validation`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => (
  <>
    <TextField
      defaultValue="Hello World"
      required
      label="Required"
    />
    <TextField
      defaultValue="Hello World"
      type="password"
      label="Password"
    />
    <TextField
      type="number"
      label="Number"
    />
    <TextField
      defaultValue="Hello World"
      readOnly
      label="Read Only"
    />
    <TextField
      defaultValue="Hello World"
      disabled
      label="Disabled"
    />
  </>
)`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => (
  <>
    <TextField
      size="small"
      defaultValue="Small"
      placeholder="Size"
    />
    <TextField
      size="medium"
      defaultValue="Medium"
      placeholder="Size"
    />
    <TextField
      size="large"
      defaultValue="Large"
      placeholder="Size"
    />
  </>
)`,...c.parameters?.docs?.source},description:{story:"Use the `size` prop to change the size of the text field: `small`, `medium` (default) or `large`.",...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => (
  <TextField
    placeholder="Color"
    defaultValue="Secondary"
  />
)`,...l.parameters?.docs?.source},description:{story:"Supports only the `secondary` color.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => (
  <TextField
    error
    errorText="Incorrect entry."
    placeholder="Error"
    defaultValue="Hello World"
  />
)`,...u.parameters?.docs?.source},description:{story:"The `error` prop toggles the error state. Use `errorText` to tell the user what is wrong.",...u.parameters?.docs?.description}}}})))()}f();export{l as Color,s as FormProps,o as Playground,c as Sizes,u as Validation,d as __namedExportsOrder,a as default};