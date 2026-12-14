import{m as V,e as C,f as N,g as k,h as O,s as A,j as a,B as i,c as D,d as M,T as q,r as I}from"./iframe-BJUsbSKZ.js";import{B as S}from"./Button-CDyX8D7e.js";import{P as b}from"./PageBanner-C4YDbFiO.js";import"./preload-helper-3rfF5FMF.js";import"./Spinner-Dh1zNhfR.js";import"./FieldContext-CME9lRBn.js";const B={active:!1},K=[],L=[["root","scenarioFrame__root"],["body","scenarioFrame__body"]],U=L.map(([e,n])=>[e,k(n,B,O(K,e))]),W=V((e={})=>Object.fromEntries(U.map(([n,r])=>[n,r.recipeFn(e)]))),d=["active"],Y=e=>({...B,...C(e)}),$=Object.assign(W,{__recipe__:!1,__name__:"scenarioFrame",raw:e=>e,classNameMap:{},variantKeys:d,variantMap:{active:["true","false"]},splitVariantProps(e){return N(e,d)},getVariantProps:Y}),c=({active:e,header:n,label:r,children:F,...T})=>{const p=$({active:e}),[E,R]=A(T),P=e&&r?{role:"region","aria-label":r}:{};return a.jsxs(i,{...M("ScenarioFrame"),className:D(p.root,E),"data-active":e,...P,...R,children:[e&&n,a.jsx(i,{className:p.body,children:F})]})};c.__docgenInfo={description:"Marks a region whose changes are an unsaved scenario.\nThe tree keeps its shape when `active` toggles, so children keep their state.",methods:[],displayName:"ScenarioFrame",props:{active:{required:!0,tsType:{name:"boolean"},description:"Draws the frame and shows `header`."},header:{required:!1,tsType:{name:"ReactNode"},description:"Shown along the top border while active, usually a `PageBanner` with the scenario's actions."},label:{required:!1,tsType:{name:"string"},description:"Accessible name for the framed region while active."},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const{expect:_,userEvent:z,within:j}=__STORYBOOK_MODULE_TEST__,ae={title:"Components/ScenarioFrame",component:c,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Marks a region whose changes are an unsaved scenario, such as a scheduling\nwhat-if. One idea for this interaction, not a settled pattern.\n\n- The border is always there; only its color changes, so nothing shifts\n- `header` sits on the top border while active, usually a `PageBanner`\n  with the scenario's actions\n- With `label`, the active frame is a named region"}}}},l=()=>a.jsx(i,{p:"16",bg:"bg.neutral.subtle",borderRadius:"4",children:a.jsx(q,{children:"Content in the framed region keeps its place and state."})}),s={args:{active:!0,label:"Scenario",header:a.jsx(b,{tone:"warning",primaryAction:a.jsx(S,{children:"Review & apply"}),children:"Scenario. Nothing is saved until you apply it."}),children:a.jsx(l,{})},play:async({canvasElement:e})=>{const n=j(e);await _(n.getByRole("region",{name:"Scenario"})).toBeVisible()}},t={args:{active:!1,children:a.jsx(l,{})}},G=()=>{const[e,n]=I.useState(!1);return a.jsxs(i,{display:"flex",flexDirection:"column",gap:"12",children:[a.jsx(S,{onClick:()=>n(r=>!r),children:e?"Discard scenario":"Start scenario"}),a.jsx(c,{active:e,label:"Scenario",header:e?a.jsx(b,{tone:"warning",children:"Scenario"}):void 0,children:a.jsx(l,{})})]})},o={args:{active:!1,children:null},render:()=>a.jsx(G,{}),play:async({canvasElement:e})=>{const n=j(e);await z.click(n.getByRole("button",{name:"Start scenario"})),await _(n.getByRole("region",{name:"Scenario"})).toBeVisible()}},ne=["Active","Inactive","Toggle"];var m,h,g;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    active: true,
    label: 'Scenario',
    header: <PageBanner tone="warning" primaryAction={<Button>Review & apply</Button>}>
        Scenario. Nothing is saved until you apply it.
      </PageBanner>,
    children: <Content />
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('region', {
      name: 'Scenario'
    })).toBeVisible();
  }
}`,...(g=(h=s.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var u,v,y;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    active: false,
    children: <Content />
  }
}`,...(y=(v=t.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var x,f,w;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    active: false,
    children: null
  },
  render: () => <ToggleExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Start scenario'
    }));
    await expect(canvas.getByRole('region', {
      name: 'Scenario'
    })).toBeVisible();
  }
}`,...(w=(f=o.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};export{s as Active,t as Inactive,o as Toggle,ne as __namedExportsOrder,ae as default};
