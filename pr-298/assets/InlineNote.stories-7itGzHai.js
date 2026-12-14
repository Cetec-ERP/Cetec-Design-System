import{j as e,V as v}from"./iframe-UlJSRsUa.js";import{F as l}from"./FormField-hQvgBW0v.js";import{T as c}from"./TextInput-BN-Abcih.js";import{I as n}from"./InlineNote-DoA7MhJ3.js";import"./preload-helper-GyKBYL_n.js";import"./FieldContext-CIfWYej1.js";import"./Label-DmpQ014p.js";import"./Button-BlhvVsxC.js";import"./Spinner-BmUuX_A8.js";import"./IconButton-DTqctMrs.js";const{expect:i,within:F}=__STORYBOOK_MODULE_TEST__,q='\n`InlineNote` is the smallest placement in the notification set: field-level\nawareness, directly beneath the control it describes. It has no title, no\nactions, and no dismiss control, and it uses the smallest type size.\n\n| Category | Placement | Tone | Dismiss |\n| --- | --- | --- | --- |\n| System | `PageBanner` | danger / warning / info | No — until resolved |\n| Feedback, blocking | `Alert` | danger | Yes |\n| Feedback, non-blocking | `Toast` | success / danger | Auto |\n| Awareness, section | `Alert` | info / warning / neutral | Optional |\n| Awareness, field | `InlineNote` | info / warning / danger | No |\n\n**Accessibility.** Give the note an `id` and point the field\'s\n`aria-describedby` at it so the message reaches screen readers on focus.\nStatic notes do not use a live-region role because that can announce the same\nmessage on mount and again on focus. Add `role="alert"` only when inserting a\nvalidation message dynamically. `tone="neutral"` uses the info icon.\n',V={title:"Components/InlineNote",component:n,tags:["autodocs"],parameters:{docs:{description:{component:q}}},argTypes:{tone:{control:"select",options:["info","success","warning","danger","neutral"]}},args:{tone:"info",children:"Use the format ORD-000000."}},t={},a={name:"Every tone",render:()=>e.jsxs(v,{alignItems:"start",gap:"8",children:[e.jsx(n,{tone:"info",children:"Use the format ORD-000000."}),e.jsx(n,{tone:"success",children:"Order number is available."}),e.jsx(n,{tone:"warning",children:"This order number is already in use on a draft."}),e.jsx(n,{tone:"danger",children:"Enter an order number."}),e.jsx(n,{tone:"neutral",children:"Neutral uses the info icon on a neutral surface."})]})},r={name:"Ex: field validation message",render:()=>e.jsxs(v,{alignItems:"stretch",gap:"16",maxW:"xs",children:[e.jsxs(l,{label:"Order number",labelFor:"order-number",children:[e.jsx(c,{id:"order-number",name:"orderNumber","aria-describedby":"order-number-note"}),e.jsx(n,{id:"order-number-note",tone:"info",children:"Use the format ORD-000000."})]}),e.jsxs(l,{label:"Quantity",labelFor:"quantity",children:[e.jsx(c,{id:"quantity",name:"quantity","aria-describedby":"quantity-note"}),e.jsx(n,{id:"quantity-note",tone:"danger",children:"Enter a quantity of at least one."})]})]})},o={name:"Test: static notes are descriptions, not live regions",render:()=>e.jsx(n,{id:"static-note",tone:"danger",children:"Enter a quantity of at least one."}),play:async({canvasElement:T})=>{const s=F(T);await i(s.getByText(/Enter a quantity/)).not.toHaveAttribute("role"),await i(s.queryByRole("alert")).not.toBeInTheDocument(),await i(s.queryByRole("status")).not.toBeInTheDocument()}},_=["Default","Tones","ExFieldValidation","FieldAssociation"];var d,m,u;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(u=(m=t.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var p,y,b;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Every tone',
  render: () => <VStack alignItems="start" gap="8">
      <InlineNote tone="info">Use the format ORD-000000.</InlineNote>
      <InlineNote tone="success">Order number is available.</InlineNote>
      <InlineNote tone="warning">
        This order number is already in use on a draft.
      </InlineNote>
      <InlineNote tone="danger">Enter an order number.</InlineNote>
      <InlineNote tone="neutral">
        Neutral uses the info icon on a neutral surface.
      </InlineNote>
    </VStack>
}`,...(b=(y=a.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var g,h,f;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Ex: field validation message',
  render: () => <VStack alignItems="stretch" gap="16" maxW="xs">
      <FormField label="Order number" labelFor="order-number">
        <TextInput id="order-number" name="orderNumber" aria-describedby="order-number-note" />
        <InlineNote id="order-number-note" tone="info">
          Use the format ORD-000000.
        </InlineNote>
      </FormField>
      <FormField label="Quantity" labelFor="quantity">
        <TextInput id="quantity" name="quantity" aria-describedby="quantity-note" />
        <InlineNote id="quantity-note" tone="danger">
          Enter a quantity of at least one.
        </InlineNote>
      </FormField>
    </VStack>
}`,...(f=(h=r.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var x,I,N;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Test: static notes are descriptions, not live regions',
  render: () => <InlineNote id="static-note" tone="danger">
      Enter a quantity of at least one.
    </InlineNote>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/Enter a quantity/)).not.toHaveAttribute('role');
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument();
  }
}`,...(N=(I=o.parameters)==null?void 0:I.docs)==null?void 0:N.source}}};export{t as Default,r as ExFieldValidation,o as FieldAssociation,a as Tones,_ as __namedExportsOrder,V as default};
