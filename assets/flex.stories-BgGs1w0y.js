import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{dt as t}from"./iframe-BLDq1K0t.js";import{i as n,n as r,r as i,t as a}from"./flex_container-CQ-ujYQD.js";import{n as o,t as s}from"./box-CceCivA0.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{o(),r(),n(),c=t(),l={title:`Components/Flex`,component:a,subcomponents:{Flex:i},tags:[`autodocs`],parameters:{docs:{description:{component:"A flexbox layout: `FlexContainer` lays out its `Flex` children."}}},args:{children:c.jsxs(c.Fragment,{children:[c.jsx(i,{children:`1`}),c.jsx(i,{children:`2`}),c.jsx(i,{children:`3`})]})},argTypes:{children:{control:!1},component:{control:!1}}},u={},d=()=>c.jsxs(a,{gap:20,children:[c.jsx(i,{size:`grow`,component:s,background:`gray-5`,children:`size=grow`}),c.jsx(i,{component:s,background:`gray-8`,style:{width:`60%`},children:`size=60%`}),c.jsx(i,{size:`grow`,component:s,background:`gray-5`,children:`size=grow`})]}),f=()=>c.jsxs(a,{gap:20,children:[c.jsx(i,{size:`auto`,component:s,background:`gray-5`,children:`size=auto`}),c.jsx(i,{component:s,background:`gray-8`,style:{width:`60%`},children:`size=60%`}),c.jsx(i,{size:`grow`,component:s,background:`gray-5`,children:`size=grow`})]}),p=()=>c.jsxs(a,{gap:10,direction:`column`,children:[c.jsx(i,{component:s,background:`gray-5`,children:`1`}),c.jsx(i,{component:s,background:`gray-5`,children:`2`}),c.jsx(i,{component:s,background:`gray-5`,children:`3`})]}),m=[`Playground`,`AutoLayout`,`VariableWidth`,`Column`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
  <FlexContainer gap={20}>
    <Flex
      size="grow"
      component={Box}
      background="gray-5"
    >
      size=grow
    </Flex>
    <Flex
      component={Box}
      background="gray-8"
      style={{
        width: '60%',
      }}
    >
      size=60%
    </Flex>
    <Flex
      size="grow"
      component={Box}
      background="gray-5"
    >
      size=grow
    </Flex>
  </FlexContainer>
)`,...d.parameters?.docs?.source},description:{story:`Auto-layout gives equal space to all items. When you set the width of one item, the others resize to match it.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => (
  <FlexContainer gap={20}>
    <Flex
      size="auto"
      component={Box}
      background="gray-5"
    >
      size=auto
    </Flex>
    <Flex
      component={Box}
      background="gray-8"
      style={{
        width: '60%',
      }}
    >
      size=60%
    </Flex>
    <Flex
      size="grow"
      component={Box}
      background="gray-5"
    >
      size=grow
    </Flex>
  </FlexContainer>
)`,...f.parameters?.docs?.source},description:{story:'With `size="auto"` an item sizes itself to the width of its content.',...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
  <FlexContainer
    gap={10}
    direction="column"
  >
    <Flex
      component={Box}
      background="gray-5"
    >
      1
    </Flex>
    <Flex
      component={Box}
      background="gray-5"
    >
      2
    </Flex>
    <Flex
      component={Box}
      background="gray-5"
    >
      3
    </Flex>
  </FlexContainer>
)`,...p.parameters?.docs?.source}}}})))()}h();export{d as AutoLayout,p as Column,u as Playground,f as VariableWidth,m as __namedExportsOrder,l as default};