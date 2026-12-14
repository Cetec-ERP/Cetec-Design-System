import{j as e,B as a,T as b}from"./iframe-UlJSRsUa.js";import{C as B}from"./Card-r4BJxl8X.js";import{S as t}from"./Skeleton-D4kjPt6a.js";import"./preload-helper-GyKBYL_n.js";const I={title:"Components/Skeleton",component:t,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Skeleton is for loading placeholders where the final layout is known. Use it to reserve space and reduce layout shift. Do not use it as a generic loading spinner or for content that will not appear in the same shape."}}},argTypes:{variant:{control:"select",options:["text","circular","rounded","rectangular"]},animation:{control:"select",options:["pulse","wave",!1]},component:{control:"text"},width:{control:"text"},height:{control:"text"}},args:{variant:"text",animation:"pulse",component:"span",width:"280",height:"24"}},n={render:f=>e.jsx(t,{...f})},r={render:()=>e.jsxs(a,{display:"grid",gap:"8",children:[e.jsx(t,{variant:"text",width:"280",height:"24"}),e.jsx(t,{variant:"rounded",width:"280",height:"40"}),e.jsx(t,{variant:"rectangular",width:"280",height:"40"}),e.jsx(t,{variant:"circular",width:"48",height:"48"})]}),parameters:{controls:{disable:!0}}},i={render:()=>e.jsxs(a,{display:"grid",gap:"8",children:[e.jsx(t,{animation:"pulse",width:"280",height:"24"}),e.jsx(t,{animation:"wave",width:"280",height:"24"}),e.jsx(t,{animation:!1,width:"280",height:"24"})]}),parameters:{controls:{disable:!0}}},o={name:"Children: Masked Content",render:()=>e.jsx(t,{variant:"text",animation:"wave",children:e.jsx(b,{weight:"bold",children:"Invoice #C-1042"})}),parameters:{controls:{disable:!0}}},s={name:"Ex: Dashboard Placeholder",render:()=>e.jsxs(B,{p:"16",display:"grid",gap:"8",maxW:"sm",children:[e.jsxs(a,{display:"grid",gap:"4",children:[e.jsx(t,{variant:"text",width:"160",height:"20"}),e.jsx(t,{variant:"text",width:"220",height:"24"})]}),e.jsxs(a,{display:"grid",gap:"6",children:[e.jsx(t,{variant:"rounded",width:"100%",height:"16"}),e.jsx(t,{variant:"rounded",width:"85%",height:"16"}),e.jsx(t,{variant:"rounded",width:"70%",height:"16"})]}),e.jsxs(a,{display:"flex",alignItems:"center",gap:"8",children:[e.jsx(t,{variant:"circular",width:"40",height:"40"}),e.jsxs(a,{display:"grid",gap:"3",children:[e.jsx(t,{variant:"text",width:"140",height:"20"}),e.jsx(t,{variant:"text",width:"100",height:"16"})]})]})]}),parameters:{controls:{disable:!0}}},P=["Default","Variants","Animations","ChildrenSizing","ExDashboardPlaceholder"];var d,h,l;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: args => <Skeleton {...args} />
}`,...(l=(h=n.parameters)==null?void 0:h.docs)==null?void 0:l.source}}};var c,p,g;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => <Box display="grid" gap="8">
      <Skeleton variant="text" width="280" height="24" />
      <Skeleton variant="rounded" width="280" height="40" />
      <Skeleton variant="rectangular" width="280" height="40" />
      <Skeleton variant="circular" width="48" height="48" />
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(g=(p=r.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var x,m,u;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <Box display="grid" gap="8">
      <Skeleton animation="pulse" width="280" height="24" />
      <Skeleton animation="wave" width="280" height="24" />
      <Skeleton animation={false} width="280" height="24" />
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(u=(m=i.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var w,v,S;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Children: Masked Content',
  render: () => <Skeleton variant="text" animation="wave">
      <Text weight="bold">Invoice #C-1042</Text>
    </Skeleton>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(S=(v=o.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var j,k,y;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Ex: Dashboard Placeholder',
  render: () => <Card p="16" display="grid" gap="8" maxW="sm">
      <Box display="grid" gap="4">
        <Skeleton variant="text" width="160" height="20" />
        <Skeleton variant="text" width="220" height="24" />
      </Box>
      <Box display="grid" gap="6">
        <Skeleton variant="rounded" width="100%" height="16" />
        <Skeleton variant="rounded" width="85%" height="16" />
        <Skeleton variant="rounded" width="70%" height="16" />
      </Box>
      <Box display="flex" alignItems="center" gap="8">
        <Skeleton variant="circular" width="40" height="40" />
        <Box display="grid" gap="3">
          <Skeleton variant="text" width="140" height="20" />
          <Skeleton variant="text" width="100" height="16" />
        </Box>
      </Box>
    </Card>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(y=(k=s.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};export{i as Animations,o as ChildrenSizing,n as Default,s as ExDashboardPlaceholder,r as Variants,P as __namedExportsOrder,I as default};
