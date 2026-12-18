import{r as c,j as e,V as W,H as Q}from"./iframe-DlQ6Isyl.js";import{B as r}from"./Button-D1xNhMsK.js";import{F as m}from"./FormField-DURF7AvG.js";import{T as d}from"./TextInput-CWDIsJR-.js";import{M as u}from"./Modal-DPo3gyFn.js";import"./preload-helper-cfJeq6mD.js";import"./Spinner-CTidCl3N.js";import"./FieldContext-BY3FHNfr.js";import"./Label-BcQoNSix.js";import"./IconButton-XdFUs0iM.js";import"./useLocale-BexhoZPC.js";import"./ModalWrapper-DNFOzcCi.js";import"./mq.hook-BbaVl-WS.js";import"./breakpoints-DU_5_Zhy.js";import"./Heading-Bu93E5c1.js";import"./FloatingLayerContext-N-DON0DF.js";import"./ModalFooter-C9mBZYX9.js";const{expect:i,userEvent:b,waitFor:B,within:p}=__STORYBOOK_MODULE_TEST__,ce={title:"Components/Modals/Modal",component:u,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Pre-built form modal with TanStack Form wiring and default footer actions. Use `ModalWrapper` when you need full compositional control."}}}},f={name:"Default",render:function(){const[s,n]=c.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>n(!0),children:"Create process"}),e.jsx(u,{open:s,onOpenChange:n,title:"Create Process",submitLabel:"Create",size:"sm",defaultValues:{name:""},onSubmit:async({close:a})=>{a()},children:a=>e.jsx(a.Field,{name:"name",children:t=>e.jsx(m,{label:"Process Name",labelFor:"processName",children:e.jsx(d,{id:"processName",name:"processName",value:t.state.value,onChange:o=>t.handleChange(o.target.value),autoFocus:!0})})})})]})}},h={name:"Validation Errors",render:function(){const[s,n]=c.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>n(!0),children:"Edit profile"}),e.jsx(u,{open:s,onOpenChange:n,title:"Edit Profile",submitLabel:"Save",size:"sm",defaultValues:{name:"",email:""},onSubmit:async({close:a})=>{a()},children:a=>e.jsxs(W,{gap:"12",alignItems:"stretch",children:[e.jsx(a.Field,{name:"name",validators:{onChange:({value:t})=>t.trim()?void 0:"Name is required"},children:t=>e.jsx(m,{label:"Full Name",labelFor:"profile-name",required:!0,invalid:!t.state.meta.isValid,errorText:t.state.meta.errors.join(", "),children:e.jsx(d,{id:"profile-name",name:"name",value:t.state.value,onChange:o=>t.handleChange(o.target.value)})})}),e.jsx(a.Field,{name:"email",validators:{onChange:({value:t})=>t.includes("@")?void 0:"Enter a valid email"},children:t=>e.jsx(m,{label:"Email",labelFor:"profile-email",required:!0,invalid:!t.state.meta.isValid,errorText:t.state.meta.errors.join(", "),children:e.jsx(d,{id:"profile-email",name:"email",type:"email",value:t.state.value,onChange:o=>t.handleChange(o.target.value)})})})]})})]})}},C={name:"Async Submit",render:function(){const[s,n]=c.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>n(!0),children:"Create project"}),e.jsx(u,{open:s,onOpenChange:n,title:"Create Project",submitLabel:"Create",size:"sm",defaultValues:{name:""},onSubmit:async({close:a})=>{await new Promise(t=>setTimeout(t,1500)),a()},children:a=>e.jsx(a.Field,{name:"name",children:t=>e.jsx(m,{label:"Project Name",labelFor:"projectName",children:e.jsx(d,{id:"projectName",name:"projectName",value:t.state.value,onChange:o=>t.handleChange(o.target.value)})})})})]})}},g={name:"Custom Footer",parameters:{docs:{description:{story:"Use the `footer` prop for non-standard action layouts. Submit wiring is consumer-owned; prefer `ModalWrapper` when the footer must call `form.handleSubmit()`."}}},render:function(){const[s,n]=c.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>n(!0),children:"Batch close"}),e.jsx(u,{open:s,onOpenChange:n,title:"Close Selected Quotes",defaultValues:{resolution:""},onSubmit:async({close:a})=>{a()},footer:e.jsxs(e.Fragment,{children:[e.jsx(r,{type:"button",variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(r,{type:"button",variant:"primary",onClick:()=>n(!1),children:"Close Lines"})]}),children:()=>e.jsx(m,{label:"Resolution",labelFor:"resolution",children:e.jsx(d,{id:"resolution",name:"resolution"})})})]})}},v={name:"Submit Button Props",tags:["!snapshot"],parameters:{docs:{description:{story:"Use `submitButtonProps` to put extra attributes, such as `data-testid` or `data-*` tracking attributes, on the default submit button. The modal still owns `type`, `onClick`, `disabled`, `loading`, and the label. It has no effect when `footer` is set."}}},render:function(){const[s,n]=c.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>n(!0),children:"Create process"}),e.jsx(u,{open:s,onOpenChange:n,title:"Create Process",submitLabel:"Create",size:"sm",defaultValues:{name:""},submitButtonProps:{"data-testid":"create-process-submit","data-track-object":"process","data-track-action":"create"},onSubmit:async({close:a})=>{a()},children:a=>e.jsx(a.Field,{name:"name",children:t=>e.jsx(m,{label:"Process Name",labelFor:"processNameTracked",children:e.jsx(d,{id:"processNameTracked",name:"processNameTracked",value:t.state.value,onChange:o=>t.handleChange(o.target.value)})})})})]})}},F={name:"Test: submitButtonProps",tags:["!dev","!autodocs","!snapshot"],render:function(){const[s,n]=c.useState(!1),[a,t]=c.useState(!1),o={"data-testid":"tracked-submit","data-track-object":"process","data-track-action":"create"};return e.jsxs(Q,{gap:"8",children:[e.jsx(r,{onClick:()=>n(!0),children:"Open default"}),e.jsx(r,{onClick:()=>t(!0),children:"Open custom"}),e.jsx(u,{open:s,onOpenChange:n,title:"Default Footer",submitLabel:"Create",submitDisabled:!0,defaultValues:{},submitButtonProps:o,onSubmit:async({close:x})=>{x()},children:()=>null}),e.jsx(u,{open:a,onOpenChange:t,title:"Custom Footer",defaultValues:{},submitButtonProps:o,onSubmit:async({close:x})=>{x()},footer:e.jsx(r,{type:"button",variant:"primary",onClick:()=>t(!1),children:"Done"}),children:()=>null})]})},play:async({canvasElement:l})=>{const s=p(l),n=p(l.ownerDocument.body);await b.click(s.getByRole("button",{name:"Open default"}));const a=await n.findByRole("dialog",{name:"Default Footer"}),t=p(a).getByRole("button",{name:"Create"});await i(t).toHaveAttribute("data-testid","tracked-submit"),await i(t).toHaveAttribute("data-track-object","process"),await i(t).toHaveAttribute("data-track-action","create"),await i(t).toHaveAttribute("type","submit"),await i(t).toBeDisabled(),await b.click(p(a).getByRole("button",{name:"Cancel"})),await B(()=>i(n.queryByRole("dialog",{name:"Default Footer"})).toBeNull()),await b.click(s.getByRole("button",{name:"Open custom"}));const o=await n.findByRole("dialog",{name:"Custom Footer"});await i(p(o).getByRole("button",{name:"Done"})).not.toHaveAttribute("data-track-object"),await i(n.queryByTestId("tracked-submit")).toBeNull(),await b.click(p(o).getByRole("button",{name:"Done"})),await B(()=>i(n.queryByRole("dialog",{name:"Custom Footer"})).toBeNull())}},y={name:"Ex: Create Process",render:function(){const[s,n]=c.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>n(!0),children:"Create New Process"}),e.jsx(u,{open:s,onOpenChange:n,title:"Create New Process",submitLabel:"Create",size:"sm",defaultValues:{name:""},onSubmit:async({value:a,close:t})=>{await new Promise(o=>setTimeout(o,800)),window.alert(`Created process: ${a.name}`),t()},children:a=>e.jsx(a.Field,{name:"name",validators:{onChange:({value:t})=>t.trim()?void 0:"Process name is required"},children:t=>e.jsx(m,{label:"Process Name",labelFor:"processName",required:!0,invalid:!t.state.meta.isValid,errorText:t.state.meta.errors.join(", "),children:e.jsx(d,{id:"processName",name:"processName",value:t.state.value,onChange:o=>t.handleChange(o.target.value),autoFocus:!0})})})})]})}},me=["Default","ValidationErrors","AsyncSubmit","CustomFooter","SubmitButtonProps","SubmitButtonPropsBehavior","ExCreateProcess"];var j,w,S;f.parameters={...f.parameters,docs:{...(j=f.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Default',
  render: function DefaultRender() {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Create process</Button>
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
}`,...(S=(w=f.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};var k,O,P;h.parameters={...h.parameters,docs:{...(k=h.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(P=(O=h.parameters)==null?void 0:O.docs)==null?void 0:P.source}}};var N,E,T;C.parameters={...C.parameters,docs:{...(N=C.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(T=(E=C.parameters)==null?void 0:E.docs)==null?void 0:T.source}}};var R,D,V;g.parameters={...g.parameters,docs:{...(R=g.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(V=(D=g.parameters)==null?void 0:D.docs)==null?void 0:V.source}}};var M,L,H;v.parameters={...v.parameters,docs:{...(M=v.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Submit Button Props',
  // The closed state looks the same as "Default", so no visual snapshot.
  tags: ['!snapshot'],
  parameters: {
    docs: {
      description: {
        story: 'Use \`submitButtonProps\` to put extra attributes, such as \`data-testid\` or \`data-*\` tracking attributes, on the default submit button. The modal still owns \`type\`, \`onClick\`, \`disabled\`, \`loading\`, and the label. It has no effect when \`footer\` is set.'
      }
    }
  },
  render: function SubmitButtonPropsRender() {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Create process</Button>
        <Modal open={open} onOpenChange={setOpen} title="Create Process" submitLabel="Create" size="sm" defaultValues={{
        name: ''
      }} submitButtonProps={{
        'data-testid': 'create-process-submit',
        'data-track-object': 'process',
        'data-track-action': 'create'
      }} onSubmit={async ({
        close
      }) => {
        close();
      }}>
          {form => <form.Field name="name">
              {field => <FormField label="Process Name" labelFor="processNameTracked">
                  <TextInput id="processNameTracked" name="processNameTracked" value={field.state.value} onChange={(event: ChangeEvent<HTMLInputElement>) => field.handleChange(event.target.value)} />
                </FormField>}
            </form.Field>}
        </Modal>
      </>;
  }
}`,...(H=(L=v.parameters)==null?void 0:L.docs)==null?void 0:H.source}}};var I,q,A;F.parameters={...F.parameters,docs:{...(I=F.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Test: submitButtonProps',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // The closed state looks the same as "Default", so no visual snapshot.
  tags: ['!dev', '!autodocs', '!snapshot'],
  render: function SubmitButtonPropsBehaviorRender() {
    const [defaultOpen, setDefaultOpen] = useState(false);
    const [footerOpen, setFooterOpen] = useState(false);
    const submitButtonProps = {
      'data-testid': 'tracked-submit',
      'data-track-object': 'process',
      'data-track-action': 'create'
    };
    return <HStack gap="8">
        <Button onClick={() => setDefaultOpen(true)}>Open default</Button>
        <Button onClick={() => setFooterOpen(true)}>Open custom</Button>
        <Modal open={defaultOpen} onOpenChange={setDefaultOpen} title="Default Footer" submitLabel="Create" submitDisabled defaultValues={{}} submitButtonProps={submitButtonProps} onSubmit={async ({
        close
      }) => {
        close();
      }}>
          {() => null}
        </Modal>
        <Modal open={footerOpen} onOpenChange={setFooterOpen} title="Custom Footer" defaultValues={{}} submitButtonProps={submitButtonProps} onSubmit={async ({
        close
      }) => {
        close();
      }} footer={<Button type="button" variant="primary" onClick={() => setFooterOpen(false)}>
              Done
            </Button>}>
          {() => null}
        </Modal>
      </HStack>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    // Default footer: the attributes reach the submit button, and the modal
    // keeps ownership of \`type\` and \`disabled\`.
    await userEvent.click(canvas.getByRole('button', {
      name: 'Open default'
    }));
    const dialog = await body.findByRole('dialog', {
      name: 'Default Footer'
    });
    const submit = within(dialog).getByRole('button', {
      name: 'Create'
    });
    await expect(submit).toHaveAttribute('data-testid', 'tracked-submit');
    await expect(submit).toHaveAttribute('data-track-object', 'process');
    await expect(submit).toHaveAttribute('data-track-action', 'create');
    await expect(submit).toHaveAttribute('type', 'submit');
    await expect(submit).toBeDisabled();
    await userEvent.click(within(dialog).getByRole('button', {
      name: 'Cancel'
    }));
    await waitFor(() => expect(body.queryByRole('dialog', {
      name: 'Default Footer'
    })).toBeNull());

    // Custom footer: \`footer\` replaces the default buttons, so the props go
    // nowhere.
    await userEvent.click(canvas.getByRole('button', {
      name: 'Open custom'
    }));
    const custom = await body.findByRole('dialog', {
      name: 'Custom Footer'
    });
    await expect(within(custom).getByRole('button', {
      name: 'Done'
    })).not.toHaveAttribute('data-track-object');
    await expect(body.queryByTestId('tracked-submit')).toBeNull();
    await userEvent.click(within(custom).getByRole('button', {
      name: 'Done'
    }));
    await waitFor(() => expect(body.queryByRole('dialog', {
      name: 'Custom Footer'
    })).toBeNull());
  }
}`,...(A=(q=F.parameters)==null?void 0:q.docs)==null?void 0:A.source}}};var z,_,U;y.parameters={...y.parameters,docs:{...(z=y.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(U=(_=y.parameters)==null?void 0:_.docs)==null?void 0:U.source}}};export{C as AsyncSubmit,g as CustomFooter,f as Default,y as ExCreateProcess,v as SubmitButtonProps,F as SubmitButtonPropsBehavior,h as ValidationErrors,me as __namedExportsOrder,ce as default};
