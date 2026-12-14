import{j as e,V as a,B as I,T as N}from"./iframe-BJUsbSKZ.js";import{B as l}from"./Button-CDyX8D7e.js";import{P as n}from"./PageBanner-C4YDbFiO.js";import"./preload-helper-3rfF5FMF.js";import"./Spinner-Dh1zNhfR.js";import"./FieldContext-CME9lRBn.js";const{expect:g,within:D}=__STORYBOOK_MODULE_TEST__,V='\n`PageBanner` is the page-width placement in the notification set. It reports a\n**system** condition — degraded service, a read-only window, a required\nmigration — and therefore has **no dismiss control**: the banner goes away when\nthe condition is resolved, not when the reader is tired of it.\n\n| Category | Placement | Tone | Dismiss |\n| --- | --- | --- | --- |\n| System | `PageBanner` | danger / warning / info | No — until resolved |\n| Feedback, blocking | `Alert` | danger | Yes |\n| Feedback, non-blocking | `Toast` | success / danger | Auto |\n| Awareness, section | `Alert` | info / warning / neutral | Optional |\n| Awareness, field | `InlineNote` | info / warning / danger | No |\n\n**Emphasis.** `subtle` tints the page edge and is the default. `bold` fills\nthe banner with the tone color and inverts text and icon; reserve it for a\ncondition that must not be scrolled past.\n\n**Actions.** Same API as `Alert` and `Toast`: `primaryAction` and\n`secondaryAction`, each a `Button`, both optional.\n\n**Accessibility.** `role="alert"` when `tone` is `danger`,\n`role="status"` otherwise. `tone="neutral"` uses the info icon.\n',F={title:"Components/PageBanner",component:n,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:V}}},argTypes:{tone:{control:"select",options:["info","success","warning","danger","neutral"]},emphasis:{control:"inline-radio",options:["subtle","bold"]}},args:{tone:"info",emphasis:"subtle",children:"Scheduled maintenance begins tonight at 22:00 UTC."}},t={},s={name:"Every tone, subtle",render:()=>e.jsxs(a,{alignItems:"stretch",gap:"0",children:[e.jsx(n,{tone:"info",children:"A new release is available."}),e.jsx(n,{tone:"success",children:"All services are operating normally."}),e.jsx(n,{tone:"warning",children:"Scheduled maintenance begins tonight at 22:00 UTC."}),e.jsx(n,{tone:"danger",children:"Order sync is failing. New orders are not reaching the warehouse."}),e.jsx(n,{tone:"neutral",children:"This environment is a sandbox. Neutral uses the info icon."})]})},r={name:"Every tone, bold",render:()=>e.jsxs(a,{alignItems:"stretch",gap:"0",children:[e.jsx(n,{tone:"info",emphasis:"bold",children:"A new release is available."}),e.jsx(n,{tone:"success",emphasis:"bold",children:"All services are operating normally."}),e.jsx(n,{tone:"warning",emphasis:"bold",children:"Scheduled maintenance begins tonight at 22:00 UTC."}),e.jsx(n,{tone:"danger",emphasis:"bold",children:"Order sync is failing. New orders are not reaching the warehouse."}),e.jsx(n,{tone:"neutral",emphasis:"bold",children:"This environment is a sandbox. Neutral uses the info icon."})]})},o={name:"Zero, one, and two actions",render:()=>e.jsxs(a,{alignItems:"stretch",gap:"0",children:[e.jsx(n,{tone:"warning",children:"No actions: the message stands alone."}),e.jsx(n,{tone:"warning",primaryAction:e.jsx(l,{size:"sm",children:"View schedule"}),children:"One action."}),e.jsx(n,{tone:"danger",emphasis:"bold",primaryAction:e.jsx(l,{size:"sm",variant:"primary",children:"Open status page"}),secondaryAction:e.jsx(l,{size:"sm",variant:"ghost",children:"Dismiss for this session"}),children:"Two actions. A banner has no built-in dismiss, so anything of that kind is an explicit, application-owned action."})]})},i={name:"Ex: degraded service above the app shell",render:()=>e.jsxs(a,{alignItems:"stretch",gap:"0",children:[e.jsx(n,{tone:"danger",emphasis:"bold",primaryAction:e.jsx(l,{size:"sm",variant:"primary",children:"Open status page"}),children:"Order sync has been failing since 14:20. New orders are queued and will send automatically once the connection recovers."}),e.jsx(I,{p:"24",children:e.jsx(N,{textStyle:"body.md",children:"Application content sits below the banner."})})]})},c={name:"Test: role by tone",render:()=>e.jsxs(a,{alignItems:"stretch",gap:"0",children:[e.jsx(n,{tone:"danger",children:"Danger banners interrupt."}),e.jsx(n,{tone:"info",children:"Every other tone announces politely."})]}),play:async({canvasElement:E})=>{const d=D(E);await g(d.getByRole("alert")).toBeInTheDocument(),await g(d.getByRole("status")).toBeInTheDocument()}},Y=["Default","SubtleTones","BoldTones","Actions","ExDegradedService","RoleByTone"];var h,m,p;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:"{}",...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var u,b,B;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Every tone, subtle',
  render: () => <VStack alignItems="stretch" gap="0">
      <PageBanner tone="info">A new release is available.</PageBanner>
      <PageBanner tone="success">
        All services are operating normally.
      </PageBanner>
      <PageBanner tone="warning">
        Scheduled maintenance begins tonight at 22:00 UTC.
      </PageBanner>
      <PageBanner tone="danger">
        Order sync is failing. New orders are not reaching the warehouse.
      </PageBanner>
      <PageBanner tone="neutral">
        This environment is a sandbox. Neutral uses the info icon.
      </PageBanner>
    </VStack>
}`,...(B=(b=s.parameters)==null?void 0:b.docs)==null?void 0:B.source}}};var y,w,x;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Every tone, bold',
  render: () => <VStack alignItems="stretch" gap="0">
      <PageBanner tone="info" emphasis="bold">
        A new release is available.
      </PageBanner>
      <PageBanner tone="success" emphasis="bold">
        All services are operating normally.
      </PageBanner>
      <PageBanner tone="warning" emphasis="bold">
        Scheduled maintenance begins tonight at 22:00 UTC.
      </PageBanner>
      <PageBanner tone="danger" emphasis="bold">
        Order sync is failing. New orders are not reaching the warehouse.
      </PageBanner>
      <PageBanner tone="neutral" emphasis="bold">
        This environment is a sandbox. Neutral uses the info icon.
      </PageBanner>
    </VStack>
}`,...(x=(w=r.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};var v,f,P;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Zero, one, and two actions',
  render: () => <VStack alignItems="stretch" gap="0">
      <PageBanner tone="warning">
        No actions: the message stands alone.
      </PageBanner>
      <PageBanner tone="warning" primaryAction={<Button size="sm">View schedule</Button>}>
        One action.
      </PageBanner>
      <PageBanner tone="danger" emphasis="bold" primaryAction={<Button size="sm" variant="primary">
            Open status page
          </Button>} secondaryAction={<Button size="sm" variant="ghost">
            Dismiss for this session
          </Button>}>
        Two actions. A banner has no built-in dismiss, so anything of that kind
        is an explicit, application-owned action.
      </PageBanner>
    </VStack>
}`,...(P=(f=o.parameters)==null?void 0:f.docs)==null?void 0:P.source}}};var T,A,S;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Ex: degraded service above the app shell',
  render: () => <VStack alignItems="stretch" gap="0">
      <PageBanner tone="danger" emphasis="bold" primaryAction={<Button size="sm" variant="primary">
            Open status page
          </Button>}>
        Order sync has been failing since 14:20. New orders are queued and will
        send automatically once the connection recovers.
      </PageBanner>
      <Box p="24">
        <Text textStyle="body.md">
          Application content sits below the banner.
        </Text>
      </Box>
    </VStack>
}`,...(S=(A=i.parameters)==null?void 0:A.docs)==null?void 0:S.source}}};var j,O,k;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Test: role by tone',
  render: () => <VStack alignItems="stretch" gap="0">
      <PageBanner tone="danger">Danger banners interrupt.</PageBanner>
      <PageBanner tone="info">Every other tone announces politely.</PageBanner>
    </VStack>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('alert')).toBeInTheDocument();
    await expect(canvas.getByRole('status')).toBeInTheDocument();
  }
}`,...(k=(O=c.parameters)==null?void 0:O.docs)==null?void 0:k.source}}};export{o as Actions,r as BoldTones,t as Default,i as ExDegradedService,c as RoleByTone,s as SubtleTones,Y as __namedExportsOrder,F as default};
