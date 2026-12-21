import{r as d,j as e,V as A}from"./iframe-CkAQklvM.js";import{B as i}from"./Button-B8eN9BVF.js";import{F as c}from"./FormField-XvsEGxgP.js";import{T as m}from"./TextInput-jjQwFR8T.js";import{M as u}from"./Modal-CvW2HVt5.js";import"./preload-helper-BfnvL9wV.js";import"./Spinner-CmxTZvLw.js";import"./FieldContext-9PtGueZ7.js";import"./Label-CB1Yl7bJ.js";import"./IconButton-Dl0U7LV6.js";import"./useLocale-DTtDquBE.js";import"./ModalWrapper-m_6V4QA3.js";import"./mq.hook-CSxYj3je.js";import"./breakpoints-DU_5_Zhy.js";import"./Heading-CK7JCM0c.js";import"./FloatingLayerContext-CHEi0DjD.js";import"./ModalFooter-CgR4fQPn.js";const{expect:l,userEvent:j,waitFor:z,within:F}=__STORYBOOK_MODULE_TEST__,x="Create process";async function _(r){const o=F(r);await l(o.getAllByRole("button")).toHaveLength(1),await l(o.getByRole("button",{name:x})).toBeVisible()}async function U(r){const o=F(r),t=F(r.ownerDocument.body);await j.click(o.getByRole("button",{name:x}));const a=await t.findByRole("dialog",{name:"Create Process"}),n=F(a),s=n.getByRole("textbox").closest("form"),p=n.getByRole("button",{name:"Create"});await l(s).not.toBeNull(),await l(p).toBeInstanceOf(HTMLButtonElement),await l(p).toHaveAttribute("type","submit"),await l(p).not.toHaveAttribute("href"),await l(p).toHaveProperty("form",s),await j.click(p),await z(()=>l(a).not.toBeInTheDocument())}const me={title:"Components/Modals/Modal",component:u,tags:["autodocs"],afterEach:async({canvasElement:r,name:o,tags:t})=>{o!=="Default"&&t.includes("snapshot")||await _(r)},parameters:{layout:"centered",docs:{description:{component:"Pre-built form modal with TanStack Form wiring and default footer actions. Use `ModalWrapper` when you need full compositional control."}}}},f={name:"Default",render:function(){const[o,t]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>t(!0),children:x}),e.jsx(u,{open:o,onOpenChange:t,title:"Create Process",submitLabel:"Create",size:"sm",defaultValues:{name:""},onSubmit:async({close:a})=>{a()},children:a=>e.jsx(a.Field,{name:"name",children:n=>e.jsx(c,{label:"Process Name",labelFor:"processName",children:e.jsx(m,{id:"processName",name:"processName",value:n.state.value,onChange:s=>n.handleChange(s.target.value),autoFocus:!0})})})})]})}},h={name:"Validation Errors",render:function(){const[o,t]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>t(!0),children:"Edit profile"}),e.jsx(u,{open:o,onOpenChange:t,title:"Edit Profile",submitLabel:"Save",size:"sm",defaultValues:{name:"",email:""},onSubmit:async({close:a})=>{a()},children:a=>e.jsxs(A,{gap:"12",alignItems:"stretch",children:[e.jsx(a.Field,{name:"name",validators:{onChange:({value:n})=>n.trim()?void 0:"Name is required"},children:n=>e.jsx(c,{label:"Full Name",labelFor:"profile-name",required:!0,invalid:!n.state.meta.isValid,errorText:n.state.meta.errors.join(", "),children:e.jsx(m,{id:"profile-name",name:"name",value:n.state.value,onChange:s=>n.handleChange(s.target.value)})})}),e.jsx(a.Field,{name:"email",validators:{onChange:({value:n})=>n.includes("@")?void 0:"Enter a valid email"},children:n=>e.jsx(c,{label:"Email",labelFor:"profile-email",required:!0,invalid:!n.state.meta.isValid,errorText:n.state.meta.errors.join(", "),children:e.jsx(m,{id:"profile-email",name:"email",type:"email",value:n.state.value,onChange:s=>n.handleChange(s.target.value)})})})]})})]})}},C={name:"Async Submit",render:function(){const[o,t]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>t(!0),children:"Create project"}),e.jsx(u,{open:o,onOpenChange:t,title:"Create Project",submitLabel:"Create",size:"sm",defaultValues:{name:""},onSubmit:async({close:a})=>{await new Promise(n=>setTimeout(n,1500)),a()},children:a=>e.jsx(a.Field,{name:"name",children:n=>e.jsx(c,{label:"Project Name",labelFor:"projectName",children:e.jsx(m,{id:"projectName",name:"projectName",value:n.state.value,onChange:s=>n.handleChange(s.target.value)})})})})]})}},b={name:"Custom Footer",parameters:{docs:{description:{story:"Use the `footer` prop for non-standard action layouts. Submit wiring is consumer-owned; prefer `ModalWrapper` when the footer must call `form.handleSubmit()`."}}},render:function(){const[o,t]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>t(!0),children:"Batch close"}),e.jsx(u,{open:o,onOpenChange:t,title:"Close Selected Quotes",defaultValues:{resolution:""},onSubmit:async({close:a})=>{a()},footer:e.jsxs(e.Fragment,{children:[e.jsx(i,{type:"button",variant:"ghost",onClick:()=>t(!1),children:"Cancel"}),e.jsx(i,{type:"button",variant:"primary",onClick:()=>t(!1),children:"Close Lines"})]}),children:()=>e.jsx(c,{label:"Resolution",labelFor:"resolution",children:e.jsx(m,{id:"resolution",name:"resolution"})})})]})}},g={name:"Ex: Create Process",render:function(){const[o,t]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>t(!0),children:"Create New Process"}),e.jsx(u,{open:o,onOpenChange:t,title:"Create New Process",submitLabel:"Create",size:"sm",defaultValues:{name:""},onSubmit:async({value:a,close:n})=>{await new Promise(s=>setTimeout(s,800)),window.alert(`Created process: ${a.name}`),n()},children:a=>e.jsx(a.Field,{name:"name",validators:{onChange:({value:n})=>n.trim()?void 0:"Process name is required"},children:n=>e.jsx(c,{label:"Process Name",labelFor:"processName",required:!0,invalid:!n.state.meta.isValid,errorText:n.state.meta.errors.join(", "),children:e.jsx(m,{id:"processName",name:"processName",value:n.state.value,onChange:s=>n.handleChange(s.target.value),autoFocus:!0})})})})]})}},W={submitButtonProps:{href:"#elsewhere",as:"div",form:"unrelated"}},v={name:"Test: default submit belongs to the modal form",tags:["!dev","!autodocs","!snapshot"],render:function(){const[o,t]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>t(!0),children:x}),e.jsx(u,{...W,open:o,onOpenChange:t,title:"Create Process",submitLabel:"Create",defaultValues:{},onSubmit:({close:a})=>a(),children:()=>e.jsx(m,{name:"name","aria-label":"Process name"})})]})},play:async({canvasElement:r})=>{await U(r)}},ue=["Default","ValidationErrors","AsyncSubmit","CustomFooter","ExCreateProcess","SubmitOwnership"];var S,y,O;f.parameters={...f.parameters,docs:{...(S=f.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Default',
  render: function DefaultRender() {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>{defaultTrigger}</Button>
        <Modal open={open} onOpenChange={setOpen} title="Create Process" submitLabel="Create" size="sm" defaultValues={{
        name: ''
      }} onSubmit={async ({
        close
      }) => {
        close();
      }}>
          {form => <form.Field name="name">
              {field => <FormField label="Process Name" labelFor="processName">
                  <TextInput id="processName" name="processName" value={field.state.value} onChange={(event: ChangeEvent<HTMLInputElement>) => field.handleChange(event.target.value)} autoFocus />
                </FormField>}
            </form.Field>}
        </Modal>
      </>;
  }
}`,...(O=(y=f.parameters)==null?void 0:y.docs)==null?void 0:O.source}}};var w,E,P;h.parameters={...h.parameters,docs:{...(w=h.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Validation Errors',
  render: function ValidationErrorsRender() {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Edit profile</Button>
        <Modal open={open} onOpenChange={setOpen} title="Edit Profile" submitLabel="Save" size="sm" defaultValues={{
        name: '',
        email: ''
      }} onSubmit={async ({
        close
      }) => {
        close();
      }}>
          {form => <VStack gap="12" alignItems="stretch">
              <form.Field name="name" validators={{
            onChange: ({
              value
            }) => !value.trim() ? 'Name is required' : undefined
          }}>
                {field => <FormField label="Full Name" labelFor="profile-name" required invalid={!field.state.meta.isValid} errorText={field.state.meta.errors.join(', ')}>
                    <TextInput id="profile-name" name="name" value={field.state.value} onChange={(event: ChangeEvent<HTMLInputElement>) => field.handleChange(event.target.value)} />
                  </FormField>}
              </form.Field>
              <form.Field name="email" validators={{
            onChange: ({
              value
            }) => !value.includes('@') ? 'Enter a valid email' : undefined
          }}>
                {field => <FormField label="Email" labelFor="profile-email" required invalid={!field.state.meta.isValid} errorText={field.state.meta.errors.join(', ')}>
                    <TextInput id="profile-email" name="email" type="email" value={field.state.value} onChange={(event: ChangeEvent<HTMLInputElement>) => field.handleChange(event.target.value)} />
                  </FormField>}
              </form.Field>
            </VStack>}
        </Modal>
      </>;
  }
}`,...(P=(E=h.parameters)==null?void 0:E.docs)==null?void 0:P.source}}};var T,B,N;C.parameters={...C.parameters,docs:{...(T=C.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Async Submit',
  render: function AsyncSubmitRender() {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Create project</Button>
        <Modal open={open} onOpenChange={setOpen} title="Create Project" submitLabel="Create" size="sm" defaultValues={{
        name: ''
      }} onSubmit={async ({
        close
      }) => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        close();
      }}>
          {form => <form.Field name="name">
              {field => <FormField label="Project Name" labelFor="projectName">
                  <TextInput id="projectName" name="projectName" value={field.state.value} onChange={(event: ChangeEvent<HTMLInputElement>) => field.handleChange(event.target.value)} />
                </FormField>}
            </form.Field>}
        </Modal>
      </>;
  }
}`,...(N=(B=C.parameters)==null?void 0:B.docs)==null?void 0:N.source}}};var V,M,k;b.parameters={...b.parameters,docs:{...(V=b.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Custom Footer',
  parameters: {
    docs: {
      description: {
        story: 'Use the \`footer\` prop for non-standard action layouts. Submit wiring is consumer-owned; prefer \`ModalWrapper\` when the footer must call \`form.handleSubmit()\`.'
      }
    }
  },
  render: function CustomFooterRender() {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Batch close</Button>
        <Modal open={open} onOpenChange={setOpen} title="Close Selected Quotes" defaultValues={{
        resolution: ''
      }} onSubmit={async ({
        close
      }) => {
        close();
      }} footer={<>
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="button" variant="primary" onClick={() => setOpen(false)}>
                Close Lines
              </Button>
            </>}>
          {() => <FormField label="Resolution" labelFor="resolution">
              <TextInput id="resolution" name="resolution" />
            </FormField>}
        </Modal>
      </>;
  }
}`,...(k=(M=b.parameters)==null?void 0:M.docs)==null?void 0:k.source}}};var R,L,I;g.parameters={...g.parameters,docs:{...(R=g.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Ex: Create Process',
  render: function ExCreateProcessRender() {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Create New Process</Button>
        <Modal open={open} onOpenChange={setOpen} title="Create New Process" submitLabel="Create" size="sm" defaultValues={{
        name: ''
      }} onSubmit={async ({
        value,
        close
      }) => {
        await new Promise(resolve => setTimeout(resolve, 800));
        window.alert(\`Created process: \${value.name}\`);
        close();
      }}>
          {form => <form.Field name="name" validators={{
          onChange: ({
            value
          }) => !value.trim() ? 'Process name is required' : undefined
        }}>
              {field => <FormField label="Process Name" labelFor="processName" required invalid={!field.state.meta.isValid} errorText={field.state.meta.errors.join(', ')}>
                  <TextInput id="processName" name="processName" value={field.state.value} onChange={(event: ChangeEvent<HTMLInputElement>) => field.handleChange(event.target.value)} autoFocus />
                </FormField>}
            </form.Field>}
        </Modal>
      </>;
  }
}`,...(I=(L=g.parameters)==null?void 0:L.docs)==null?void 0:I.source}}};var D,q,H;v.parameters={...v.parameters,docs:{...(D=v.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Test: default submit belongs to the modal form',
  // Test-only: hidden from the sidebar and docs. Ends closed like "Default".
  tags: ['!dev', '!autodocs', '!snapshot'],
  render: function SubmitOwnershipRender() {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>{defaultTrigger}</Button>
        <Modal {...untypedProps} open={open} onOpenChange={setOpen} title="Create Process" submitLabel="Create" defaultValues={{}} onSubmit={({
        close
      }) => close()}>
          {() => <TextInput name="name" aria-label="Process name" />}
        </Modal>
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    await checkSubmitOwnership(canvasElement);
  }
}`,...(H=(q=v.parameters)==null?void 0:q.docs)==null?void 0:H.source}}};export{C as AsyncSubmit,b as CustomFooter,f as Default,g as ExCreateProcess,v as SubmitOwnership,h as ValidationErrors,ue as __namedExportsOrder,me as default};
