import{r as m,j as e,V as Q,H as $}from"./iframe-bBVz5PJf.js";import{B as i}from"./Button-Ccu8CBM6.js";import{F as c}from"./FormField-BaI4gYRf.js";import{T as d}from"./TextInput-CWdhEONI.js";import{M as u}from"./Modal-D9LDWyHc.js";import"./preload-helper-cfJeq6mD.js";import"./Spinner-CMZ9GoUC.js";import"./FieldContext-CjDzY8kZ.js";import"./Label-BmnQ9Vm6.js";import"./IconButton-BnieT88K.js";import"./useLocale-0z_Mgmvn.js";import"./ModalWrapper-BPLiYJ_l.js";import"./mq.hook-CuMeojcq.js";import"./breakpoints-DU_5_Zhy.js";import"./Heading-tk96ikKI.js";import"./FloatingLayerContext-CrZf7P2n.js";import"./ModalFooter-DylU1Npd.js";const{expect:s,userEvent:b,waitFor:x,within:p}=__STORYBOOK_MODULE_TEST__,ce={title:"Components/Modals/Modal",component:u,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Pre-built form modal with TanStack Form wiring and default footer actions. Use `ModalWrapper` when you need full compositional control."}}}},f={name:"Default",render:function(){const[r,n]=m.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>n(!0),children:"Create process"}),e.jsx(u,{open:r,onOpenChange:n,title:"Create Process",submitLabel:"Create",size:"sm",defaultValues:{name:""},onSubmit:async({close:a})=>{a()},children:a=>e.jsx(a.Field,{name:"name",children:t=>e.jsx(c,{label:"Process Name",labelFor:"processName",children:e.jsx(d,{id:"processName",name:"processName",value:t.state.value,onChange:o=>t.handleChange(o.target.value),autoFocus:!0})})})})]})}},h={name:"Validation Errors",render:function(){const[r,n]=m.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>n(!0),children:"Edit profile"}),e.jsx(u,{open:r,onOpenChange:n,title:"Edit Profile",submitLabel:"Save",size:"sm",defaultValues:{name:"",email:""},onSubmit:async({close:a})=>{a()},children:a=>e.jsxs(Q,{gap:"12",alignItems:"stretch",children:[e.jsx(a.Field,{name:"name",validators:{onChange:({value:t})=>t.trim()?void 0:"Name is required"},children:t=>e.jsx(c,{label:"Full Name",labelFor:"profile-name",required:!0,invalid:!t.state.meta.isValid,errorText:t.state.meta.errors.join(", "),children:e.jsx(d,{id:"profile-name",name:"name",value:t.state.value,onChange:o=>t.handleChange(o.target.value)})})}),e.jsx(a.Field,{name:"email",validators:{onChange:({value:t})=>t.includes("@")?void 0:"Enter a valid email"},children:t=>e.jsx(c,{label:"Email",labelFor:"profile-email",required:!0,invalid:!t.state.meta.isValid,errorText:t.state.meta.errors.join(", "),children:e.jsx(d,{id:"profile-email",name:"email",type:"email",value:t.state.value,onChange:o=>t.handleChange(o.target.value)})})})]})})]})}},C={name:"Async Submit",render:function(){const[r,n]=m.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>n(!0),children:"Create project"}),e.jsx(u,{open:r,onOpenChange:n,title:"Create Project",submitLabel:"Create",size:"sm",defaultValues:{name:""},onSubmit:async({close:a})=>{await new Promise(t=>setTimeout(t,1500)),a()},children:a=>e.jsx(a.Field,{name:"name",children:t=>e.jsx(c,{label:"Project Name",labelFor:"projectName",children:e.jsx(d,{id:"projectName",name:"projectName",value:t.state.value,onChange:o=>t.handleChange(o.target.value)})})})})]})}},v={name:"Custom Footer",parameters:{docs:{description:{story:"Use the `footer` prop for non-standard action layouts. Submit wiring is consumer-owned; prefer `ModalWrapper` when the footer must call `form.handleSubmit()`."}}},render:function(){const[r,n]=m.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>n(!0),children:"Batch close"}),e.jsx(u,{open:r,onOpenChange:n,title:"Close Selected Quotes",defaultValues:{resolution:""},onSubmit:async({close:a})=>{a()},footer:e.jsxs(e.Fragment,{children:[e.jsx(i,{type:"button",variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(i,{type:"button",variant:"primary",onClick:()=>n(!1),children:"Close Lines"})]}),children:()=>e.jsx(c,{label:"Resolution",labelFor:"resolution",children:e.jsx(d,{id:"resolution",name:"resolution"})})})]})}},g={name:"Submit Button Props",tags:["!snapshot"],parameters:{docs:{description:{story:"Use `submitButtonProps` to put extra attributes, such as `data-testid` or `data-*` tracking attributes, on the default submit button. The modal still owns `type`, `onClick`, `disabled`, `loading`, `href`, `as`, `form`, and the label. It has no effect when `footer` is set."}}},render:function(){const[r,n]=m.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>n(!0),children:"Create process"}),e.jsx(u,{open:r,onOpenChange:n,title:"Create Process",submitLabel:"Create",size:"sm",defaultValues:{name:""},submitButtonProps:{"data-testid":"create-process-submit","data-track-object":"process","data-track-action":"create"},onSubmit:async({close:a})=>{a()},children:a=>e.jsx(a.Field,{name:"name",children:t=>e.jsx(c,{label:"Process Name",labelFor:"processNameTracked",children:e.jsx(d,{id:"processNameTracked",name:"processNameTracked",value:t.state.value,onChange:o=>t.handleChange(o.target.value)})})})})]})}},F={name:"Test: submitButtonProps",tags:["!dev","!autodocs"],render:function(){const[r,n]=m.useState(!1),[a,t]=m.useState(!1),o={"data-testid":"tracked-submit","data-track-object":"process","data-track-action":"create"},W={...o,href:"/processes",as:"a",form:"some-other-form"};return e.jsxs($,{gap:"8",children:[e.jsx(i,{onClick:()=>n(!0),children:"Open default"}),e.jsx(i,{onClick:()=>t(!0),children:"Open custom"}),e.jsx(u,{open:r,onOpenChange:n,title:"Default Footer",submitLabel:"Create",submitDisabled:!0,defaultValues:{},submitButtonProps:W,onSubmit:async({close:B})=>{B()},children:()=>null}),e.jsx(u,{open:a,onOpenChange:t,title:"Custom Footer",defaultValues:{},submitButtonProps:o,onSubmit:async({close:B})=>{B()},footer:e.jsx(i,{type:"button",variant:"primary",onClick:()=>t(!1),children:"Done"}),children:()=>null})]})},play:async({canvasElement:l})=>{const r=p(l),n=p(l.ownerDocument.body);await b.click(r.getByRole("button",{name:"Open default"}));const a=await n.findByRole("dialog",{name:"Default Footer"}),t=p(a).getByRole("button",{name:"Create"});await s(t).toHaveAttribute("data-testid","tracked-submit"),await s(t).toHaveAttribute("data-track-object","process"),await s(t).toHaveAttribute("data-track-action","create"),await s(t).toHaveAttribute("type","submit"),await s(t).toBeDisabled(),await s(t.tagName).toBe("BUTTON"),await s(t).not.toHaveAttribute("href"),await s(t).not.toHaveAttribute("form"),await s(t.closest("form")).not.toBeNull(),await b.click(p(a).getByRole("button",{name:"Cancel"})),await x(()=>s(n.queryByRole("dialog",{name:"Default Footer"})).toBeNull()),await b.click(r.getByRole("button",{name:"Open custom"}));const o=await n.findByRole("dialog",{name:"Custom Footer"});await s(p(o).getByRole("button",{name:"Done"})).not.toHaveAttribute("data-track-object"),await s(n.queryByTestId("tracked-submit")).toBeNull(),await b.click(p(o).getByRole("button",{name:"Done"})),await x(()=>s(n.queryByRole("dialog",{name:"Custom Footer"})).toBeNull())}},y={name:"Ex: Create Process",render:function(){const[r,n]=m.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{onClick:()=>n(!0),children:"Create New Process"}),e.jsx(u,{open:r,onOpenChange:n,title:"Create New Process",submitLabel:"Create",size:"sm",defaultValues:{name:""},onSubmit:async({value:a,close:t})=>{await new Promise(o=>setTimeout(o,800)),window.alert(`Created process: ${a.name}`),t()},children:a=>e.jsx(a.Field,{name:"name",validators:{onChange:({value:t})=>t.trim()?void 0:"Process name is required"},children:t=>e.jsx(c,{label:"Process Name",labelFor:"processName",required:!0,invalid:!t.state.meta.isValid,errorText:t.state.meta.errors.join(", "),children:e.jsx(d,{id:"processName",name:"processName",value:t.state.value,onChange:o=>t.handleChange(o.target.value),autoFocus:!0})})})})]})}},de=["Default","ValidationErrors","AsyncSubmit","CustomFooter","SubmitButtonProps","SubmitButtonPropsBehavior","ExCreateProcess"];var w,j,S;f.parameters={...f.parameters,docs:{...(w=f.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(S=(j=f.parameters)==null?void 0:j.docs)==null?void 0:S.source}}};var O,k,P;h.parameters={...h.parameters,docs:{...(O=h.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
}`,...(P=(k=h.parameters)==null?void 0:k.docs)==null?void 0:P.source}}};var N,T,E;C.parameters={...C.parameters,docs:{...(N=C.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(E=(T=C.parameters)==null?void 0:T.docs)==null?void 0:E.source}}};var R,V,D;v.parameters={...v.parameters,docs:{...(R=v.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(D=(V=v.parameters)==null?void 0:V.docs)==null?void 0:D.source}}};var M,H,L;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Submit Button Props',
  // The closed state looks the same as "Default", so no visual snapshot.
  tags: ['!snapshot'],
  parameters: {
    docs: {
      description: {
        story: 'Use \`submitButtonProps\` to put extra attributes, such as \`data-testid\` or \`data-*\` tracking attributes, on the default submit button. The modal still owns \`type\`, \`onClick\`, \`disabled\`, \`loading\`, \`href\`, \`as\`, \`form\`, and the label. It has no effect when \`footer\` is set.'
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
}`,...(L=(H=g.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};var A,I,q;F.parameters={...F.parameters,docs:{...(A=F.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Test: submitButtonProps',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  render: function SubmitButtonPropsBehaviorRender() {
    const [defaultOpen, setDefaultOpen] = useState(false);
    const [footerOpen, setFooterOpen] = useState(false);
    const submitButtonProps = {
      'data-testid': 'tracked-submit',
      'data-track-object': 'process',
      'data-track-action': 'create'
    };
    // Reserved keys that the types reject. A caller without types can still
    // pass them, so the modal must drop them at runtime.
    const reservedProps = {
      ...submitButtonProps,
      href: '/processes',
      as: 'a',
      form: 'some-other-form'
    } as unknown as ModalSubmitButtonProps;
    return <HStack gap="8">
        <Button onClick={() => setDefaultOpen(true)}>Open default</Button>
        <Button onClick={() => setFooterOpen(true)}>Open custom</Button>
        <Modal open={defaultOpen} onOpenChange={setDefaultOpen} title="Default Footer" submitLabel="Create" submitDisabled defaultValues={{}} submitButtonProps={reservedProps} onSubmit={async ({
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
    // \`href\`, \`as\`, and \`form\` are dropped, so the button stays a submit
    // button inside the modal's form.
    await expect(submit.tagName).toBe('BUTTON');
    await expect(submit).not.toHaveAttribute('href');
    await expect(submit).not.toHaveAttribute('form');
    await expect(submit.closest('form')).not.toBeNull();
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
}`,...(q=(I=F.parameters)==null?void 0:I.docs)==null?void 0:q.source}}};var z,U,_;y.parameters={...y.parameters,docs:{...(z=y.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(_=(U=y.parameters)==null?void 0:U.docs)==null?void 0:_.source}}};export{C as AsyncSubmit,v as CustomFooter,f as Default,y as ExCreateProcess,g as SubmitButtonProps,F as SubmitButtonPropsBehavior,h as ValidationErrors,de as __namedExportsOrder,ce as default};
