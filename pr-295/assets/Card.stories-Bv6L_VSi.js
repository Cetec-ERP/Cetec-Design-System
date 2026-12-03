import{j as e,W as A,F as i,T as n,H as E,G as P,V as s,B as x,a as We}from"./iframe-qjSfJi9h.js";import{B as Ge}from"./BreakpointIndicator-BE5i7XB_.js";import{B as L}from"./Button-By3E2Vcb.js";import{H as t}from"./Heading-CbI9TDUE.js";import{C as a}from"./Card-BORMwqAQ.js";import"./preload-helper-sp4Q_4U6.js";import"./mq.hook-1VthqMX0.js";import"./breakpoints-DU_5_Zhy.js";import"./Tag-Y239G-ny.js";import"./Spinner-CKujlpd1.js";import"./FieldContext-D6-k5j-q.js";const{expect:l,fn:b,userEvent:h,waitFor:z,within:Re}=__STORYBOOK_MODULE_TEST__,Ze={title:"Components/Card",component:a,parameters:{layout:"centered",docs:{description:{component:`Card component for containing content with optional interactivity.

Features:
- Non-interactive by default (renders as div)
- Five visual variants: default, flat, sunken, ghost, overlay
- Polymorphic \`as\` prop for semantic elements (article, section, etc.)
- Interactive mode for clickable cards
- Auto-interactive when href or onClick is provided
- Accessible focus and disabled states`}}},tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","flat","ghost","sunken","overlay"],description:"Visual style variants",table:{defaultValue:{summary:"default"}}},interactive:{control:"boolean",description:"Makes card interactive (clickable). Auto-set when href or onClick provided.",table:{defaultValue:{summary:"false"}}},disabled:{control:"boolean",description:"Disabled state for interactive cards"},href:{control:"text",description:"When provided, card renders as anchor and becomes interactive"},as:{control:"select",options:["div","article","section","aside","button","a"],description:"Semantic element to render as",table:{defaultValue:{summary:"div"}}},children:{control:!1,description:"Card content"}},args:{onClick:b()}},ze=b(),Ne=({title:r,description:o})=>e.jsxs(s,{p:"16",gap:"8",alignItems:"flex-start",children:[e.jsx(t,{level:"h3",children:r}),e.jsx(n,{children:o})]}),S={name:"Static",render:()=>e.jsxs(A,{justifyContent:"center",gap:"24",p:"40",children:[e.jsx(a,{children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Default Card"}),e.jsx(n,{children:"Static card with shadow"})]})}),e.jsx(a,{variant:"flat",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Flat Card"}),e.jsx(n,{children:"Static card with flat style"})]})}),e.jsx(a,{variant:"sunken",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Sunken Card"}),e.jsx(n,{children:"Static with sunken background"})]})}),e.jsx(a,{variant:"ghost",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Ghost Card"}),e.jsx(n,{children:"Static with transparent background"})]})}),e.jsx(a,{variant:"overlay",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Overlay Card"}),e.jsx(n,{children:"Static card with shadow"})]})})]})},w={name:"Interactive",render:r=>e.jsxs(A,{justifyContent:"center",gap:"24",p:"40",children:[e.jsx(a,{onClick:r.onClick,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Default Card"}),e.jsx(n,{children:"Static card with shadow"})]})}),e.jsx(a,{variant:"flat",onClick:r.onClick,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Flat Card"}),e.jsx(n,{children:"Static card with flat style"})]})}),e.jsx(a,{variant:"sunken",onClick:r.onClick,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Sunken Card"}),e.jsx(n,{children:"Static with sunken background"})]})}),e.jsx(a,{variant:"ghost",onClick:r.onClick,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Ghost Card"}),e.jsx(n,{children:"Static with transparent background"})]})})]})},m=b(r=>r.preventDefault()),y={name:"Click Handler",tags:["!dev","!autodocs","!snapshot"],args:{onClick:b()},render:r=>e.jsxs(E,{gap:"16",p:"16",children:[e.jsx(a,{onClick:r.onClick,children:e.jsx(n,{p:"16",children:"Enabled card"})}),e.jsx(a,{onClick:r.onClick,disabled:!0,children:e.jsx(n,{p:"16",children:"Disabled card"})}),e.jsx(a,{href:"#",onClick:m,children:e.jsx(n,{p:"16",children:"Enabled link card"})}),e.jsx(a,{href:"#",onClick:m,disabled:!0,children:e.jsx(n,{p:"16",children:"Disabled link card"})})]}),play:async({args:r,canvasElement:o})=>{const c=Re(o),p=o.ownerDocument.location;m.mockClear(),await h.click(c.getByRole("button",{name:"Enabled card"})),await l(r.onClick).toHaveBeenCalledTimes(1),await l(c.getByRole("button",{name:"Disabled card"})).toBeDisabled();const u=c.getByRole("link",{name:"Enabled link card"});await l(u).toHaveAttribute("href","#"),await h.click(u),await l(m).toHaveBeenCalledTimes(1);const d=c.getByRole("link",{name:"Disabled link card"});await l(d).not.toHaveAttribute("href"),await l(d).toHaveAttribute("aria-disabled","true"),await l(d).toHaveAttribute("tabindex","0");const j=p.href;await h.click(d,{pointerEventsCheck:0}),await l(m).toHaveBeenCalledTimes(1),await l(p.href).toBe(j)}},T={name:"Test: keyboard on a disabled link card",tags:["!dev","!autodocs"],args:{onClick:b()},render:r=>e.jsxs(E,{gap:"16",p:"16",children:[e.jsx(L,{children:"Start here"}),e.jsx(a,{href:"#disabled-link-target",onClick:r.onClick,disabled:!0,children:e.jsx(n,{p:"16",children:"Disabled link card"})})]}),play:async({args:r,canvasElement:o})=>{const c=Re(o),p=o.ownerDocument,u=c.getByRole("link",{name:"Disabled link card"}),d=[],j=V=>{const R=V.target.closest("a[href]");R&&!V.defaultPrevented&&d.push(R.getAttribute("href")??""),V.preventDefault()};p.addEventListener("click",j);try{await h.click(c.getByRole("button",{name:"Start here"})),await h.tab(),await z(()=>l(u).toHaveFocus()),await h.keyboard("{Enter}"),await z(()=>l(u).toHaveFocus()),await l(r.onClick).not.toHaveBeenCalled(),await l(d).toEqual([])}finally{p.removeEventListener("click",j)}}},H={name:"Link Card",render:()=>e.jsx(a,{href:"#link-target",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Link Card"}),e.jsx(n,{children:"Renders as anchor element automatically."})]})})},D={name:"Disabled states",render:()=>e.jsxs(A,{justifyContent:"center",gap:"24",p:"40",children:[e.jsx(a,{disabled:!0,href:"#link-target",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Default Card"}),e.jsx(n,{children:"Static card with shadow"})]})}),e.jsx(a,{variant:"flat",disabled:!0,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Flat Card"}),e.jsx(n,{children:"Static card with flat style"})]})}),e.jsx(a,{variant:"sunken",disabled:!0,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Sunken Card"}),e.jsx(n,{children:"Static with sunken background"})]})}),e.jsx(a,{variant:"ghost",disabled:!0,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Ghost Card"}),e.jsx(n,{children:"Static with transparent background"})]})}),e.jsx(a,{variant:"overlay",disabled:!0,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Overlay Card"}),e.jsx(n,{children:"Static card with shadow"})]})})]})},F={render:()=>e.jsxs(P,{gridTemplateColumns:"repeat(3, 1fr)",gap:"16",children:[e.jsx(a,{as:"article",children:e.jsxs(s,{p:"12",gap:"4",alignItems:"flex-start",children:[e.jsx(x,{as:"code",fontSize:"14",color:"blue.50",children:"article"}),e.jsx(n,{children:"For blog posts, news"})]})}),e.jsx(a,{as:"section",variant:"flat",children:e.jsxs(s,{p:"12",gap:"4",alignItems:"flex-start",children:[e.jsx(x,{as:"code",fontSize:"14",color:"blue.50",children:"section"}),e.jsx(n,{children:"For grouped content"})]})}),e.jsx(a,{as:"aside",variant:"ghost",children:e.jsxs(s,{p:"12",gap:"4",alignItems:"flex-start",children:[e.jsx(x,{as:"code",fontSize:"14",color:"blue.50",children:"aside"}),e.jsx(n,{children:"For supplementary content"})]})})]}),parameters:{controls:{disable:!0}}},B={render:()=>e.jsxs(P,{w:"full",h:"full",position:"relative",placeContent:"center",alignItems:"center",justifyItems:"center",gap:"16",children:[e.jsx(a,{p:{base:"56",xs:"40",sm:"24",md:"16"},variant:{base:"sunken",xs:"flat",sm:"default"},children:"Conditional Card"}),e.jsxs(s,{gap:"4",children:[e.jsxs(n,{textAlign:"center",textStyle:"mono.sm",_after:{display:"inline",content:{base:'"56"',xs:'"40"',sm:'"24"',md:'"16"'},color:"text.bold",fontWeight:"bold"},children:["Padding:"," "]}),e.jsxs(n,{textAlign:"center",textStyle:"mono.sm",_after:{display:"inline",content:{base:'"sunken"',xs:'"flat"',sm:'"default"'},color:"text.bold",fontWeight:"bold"},children:["Variant:"," "]})]}),e.jsx(Ge,{})]}),parameters:{controls:{disable:!0}}},I={name:"Product Card",render:()=>e.jsx(a,{overflow:"hidden",children:e.jsxs(s,{gap:"0",children:[e.jsx(x,{bg:"blue.50",aspectRatio:"wide",w:"280"}),e.jsxs(i,{flexDir:"column",p:"16",gap:"8",alignItems:"flex-start",w:"full",children:[e.jsx(t,{level:"h4",children:"Product Name"}),e.jsx(n,{children:"$99.99"}),e.jsx(L,{variant:"primary",onClick:ze,children:"Add to Cart"})]})]})}),parameters:{controls:{disable:!0}}},f={name:"Profile",render:()=>e.jsx(a,{variant:"flat",children:e.jsxs(E,{p:"16",gap:"16",children:[e.jsx(x,{bg:"blue.60",w:"64",h:"64",borderRadius:"100",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:"0",children:e.jsx(We,{name:"user",size:"32",fill:"icon.inverse"})}),e.jsxs(i,{flexDir:"column",alignItems:"flex-start",w:"full",children:[e.jsx(t,{level:"h4",children:"Jane Doe"}),e.jsx(n,{color:"text.muted",children:"Product Designer"}),e.jsx(L,{size:"sm",mt:"12",children:"View Profile"})]})]})}),parameters:{controls:{disable:!0}}},k={name:"Stats Card",render:()=>e.jsxs(E,{gap:"16",children:[e.jsx(a,{variant:"overlay",children:e.jsxs(s,{p:"16",gap:"4",alignItems:"flex-start",children:[e.jsx(n,{color:"text.subtlest",fontSize:"14",children:"Total Users"}),e.jsx(t,{level:"h2",children:"12,345"}),e.jsx(n,{color:"text.subtlest",fontSize:"14",children:"+12% from last month"})]})}),e.jsx(a,{variant:"overlay",children:e.jsxs(s,{p:"16",gap:"4",alignItems:"flex-start",children:[e.jsx(n,{color:"text.subtlest",fontSize:"14",children:"Revenue"}),e.jsx(t,{level:"h2",children:"$54,321"}),e.jsx(n,{color:"text.subtlest",fontSize:"14",children:"+8% from last month"})]})})]}),parameters:{controls:{disable:!0}}},g={render:()=>e.jsx(P,{gridTemplateColumns:"repeat(3, 1fr)",gap:"16",w:"4xl",p:"40",children:[1,2,3,4,5,6].map(r=>e.jsx(a,{variant:"flat",interactive:!0,children:e.jsxs(s,{p:"16",gap:"8",alignItems:"flex-start",children:[e.jsxs(t,{level:"h4",children:["Card ",r]}),e.jsx(n,{children:"Card content goes here."})]})},`card-${r}`))}),parameters:{controls:{disable:!0}}},C={name:"Interactive vs Non-interactive",render:r=>e.jsxs(s,{gap:"24",alignItems:"flex-start",children:[e.jsxs("div",{children:[e.jsx(x,{mb:"8",fontSize:"14",fontWeight:"bold",children:"Non-Interactive (Content Container)"}),e.jsx(a,{children:e.jsxs(s,{p:"16",gap:"0",alignItems:"flex-start",children:[e.jsx(t,{level:"h4",children:"Static Card"}),e.jsx(n,{children:"This is a content container. No hover effects."}),e.jsx(L,{variant:"primary",mt:"16",onClick:ze,children:"Action Inside"})]})})]}),e.jsxs("div",{children:[e.jsx(x,{mb:"8",fontSize:"14",fontWeight:"bold",children:"Interactive (Clickable Card)"}),e.jsx(a,{onClick:r.onClick,children:e.jsxs(s,{p:"16",gap:"8",alignItems:"flex-start",children:[e.jsx(t,{level:"h4",children:"Clickable Card"}),e.jsx(n,{children:"The entire card is clickable. Hover to see effects."})]})})]})]}),parameters:{controls:{disable:!0}}},v={args:{interactive:!1,disabled:!1,children:e.jsx(Ne,{title:"Playground Card",description:"Adjust the controls to see different variations."})}},en=["Default","Interactive","ClickHandler","DisabledLinkKeyboard","LinkCard","Disabled","SemanticElements","ConditionalBreakpoints","ProductCard","ProfileCard","StatsCard","CardGrid","InteractiveComparison","Playground"];var W,G,N;S.parameters={...S.parameters,docs:{...(W=S.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Static',
  render: () => <Wrap justifyContent="center" gap="24" p="40">
      <Card>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Default Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
      <Card variant="flat">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Flat Card</Heading>
          <Text>Static card with flat style</Text>
        </Flex>
      </Card>
      <Card variant="sunken">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Sunken Card</Heading>
          <Text>Static with sunken background</Text>
        </Flex>
      </Card>
      <Card variant="ghost">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Ghost Card</Heading>
          <Text>Static with transparent background</Text>
        </Flex>
      </Card>
      <Card variant="overlay">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Overlay Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
    </Wrap>
}`,...(N=(G=S.parameters)==null?void 0:G.docs)==null?void 0:N.source}}};var _,O,$;w.parameters={...w.parameters,docs:{...(_=w.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Interactive',
  render: args => <Wrap justifyContent="center" gap="24" p="40">
      <Card onClick={args.onClick}>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Default Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
      <Card variant="flat" onClick={args.onClick}>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Flat Card</Heading>
          <Text>Static card with flat style</Text>
        </Flex>
      </Card>
      <Card variant="sunken" onClick={args.onClick}>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Sunken Card</Heading>
          <Text>Static with sunken background</Text>
        </Flex>
      </Card>
      <Card variant="ghost" onClick={args.onClick}>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Ghost Card</Heading>
          <Text>Static with transparent background</Text>
        </Flex>
      </Card>
    </Wrap>
}`,...($=(O=w.parameters)==null?void 0:O.docs)==null?void 0:$.source}}};var U,K,M;y.parameters={...y.parameters,docs:{...(U=y.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Click Handler',
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    onClick: fn()
  },
  render: args => <HStack gap="16" p="16">
      <Card onClick={args.onClick}>
        <Text p="16">Enabled card</Text>
      </Card>
      <Card onClick={args.onClick} disabled>
        <Text p="16">Disabled card</Text>
      </Card>
      <Card href="#" onClick={linkClick}>
        <Text p="16">Enabled link card</Text>
      </Card>
      <Card href="#" onClick={linkClick} disabled>
        <Text p="16">Disabled link card</Text>
      </Card>
    </HStack>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const location = canvasElement.ownerDocument.location;
    linkClick.mockClear();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Enabled card'
    }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(canvas.getByRole('button', {
      name: 'Disabled card'
    })).toBeDisabled();

    // A link card calls onClick.
    const link = canvas.getByRole('link', {
      name: 'Enabled link card'
    });
    await expect(link).toHaveAttribute('href', '#');
    await userEvent.click(link);
    await expect(linkClick).toHaveBeenCalledTimes(1);

    // A disabled link card neither calls onClick nor navigates. It has no
    // href, so a middle-click or the context menu cannot open it either. It
    // stays a focusable link, so a keyboard user can still reach it.
    const disabledLink = canvas.getByRole('link', {
      name: 'Disabled link card'
    });
    await expect(disabledLink).not.toHaveAttribute('href');
    await expect(disabledLink).toHaveAttribute('aria-disabled', 'true');
    await expect(disabledLink).toHaveAttribute('tabindex', '0');
    // The disabled style turns off pointer events. Click anyway, as a
    // script or assistive technology can, to check the click guard.
    const urlBefore = location.href;
    await userEvent.click(disabledLink, {
      pointerEventsCheck: 0
    });
    await expect(linkClick).toHaveBeenCalledTimes(1);
    await expect(location.href).toBe(urlBefore);
  }
}`,...(M=(K=y.parameters)==null?void 0:K.docs)==null?void 0:M.source}}};var q,J,Y;T.parameters={...T.parameters,docs:{...(q=T.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Test: keyboard on a disabled link card',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  args: {
    onClick: fn()
  },
  render: args => <HStack gap="16" p="16">
      <Button>Start here</Button>
      <Card href="#disabled-link-target" onClick={args.onClick} disabled>
        <Text p="16">Disabled link card</Text>
      </Card>
    </HStack>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const disabledLink = canvas.getByRole('link', {
      name: 'Disabled link card'
    });

    // Record any click that would follow a link, then stop it, so a broken
    // card fails this check instead of leaving the test page.
    const followedLinks: string[] = [];
    const recordFollowedLink = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest('a[href]');
      if (anchor && !event.defaultPrevented) {
        followedLinks.push(anchor.getAttribute('href') ?? '');
      }
      event.preventDefault();
    };
    doc.addEventListener('click', recordFollowedLink);
    try {
      // Tab reaches the disabled link card, so a keyboard user can find it
      // and hear that it is disabled.
      await userEvent.click(canvas.getByRole('button', {
        name: 'Start here'
      }));
      await userEvent.tab();
      await waitFor(() => expect(disabledLink).toHaveFocus());

      // Enter neither calls onClick nor follows the link, and focus stays on
      // the card.
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(disabledLink).toHaveFocus());
      await expect(args.onClick).not.toHaveBeenCalled();
      await expect(followedLinks).toEqual([]);
    } finally {
      doc.removeEventListener('click', recordFollowedLink);
    }
  }
}`,...(Y=(J=T.parameters)==null?void 0:J.docs)==null?void 0:Y.source}}};var Q,X,Z;H.parameters={...H.parameters,docs:{...(Q=H.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'Link Card',
  render: () => <Card href="#link-target">
      <Flex flexDir="column" p={'16'}>
        <Heading level="h3">Link Card</Heading>
        <Text>Renders as anchor element automatically.</Text>
      </Flex>
    </Card>
}`,...(Z=(X=H.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,ne,ae;D.parameters={...D.parameters,docs:{...(ee=D.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'Disabled states',
  render: () => <Wrap justifyContent="center" gap="24" p="40">
      <Card disabled href="#link-target">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Default Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
      <Card variant="flat" disabled>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Flat Card</Heading>
          <Text>Static card with flat style</Text>
        </Flex>
      </Card>
      <Card variant="sunken" disabled>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Sunken Card</Heading>
          <Text>Static with sunken background</Text>
        </Flex>
      </Card>
      <Card variant="ghost" disabled>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Ghost Card</Heading>
          <Text>Static with transparent background</Text>
        </Flex>
      </Card>
      <Card variant="overlay" disabled>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Overlay Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
    </Wrap>
}`,...(ae=(ne=D.parameters)==null?void 0:ne.docs)==null?void 0:ae.source}}};var te,re,ie;F.parameters={...F.parameters,docs:{...(te=F.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => <Grid gridTemplateColumns="repeat(3, 1fr)" gap="16">
      <Card as="article">
        <VStack p="12" gap="4" alignItems="flex-start">
          <Box as="code" fontSize="14" color="blue.50">
            article
          </Box>
          <Text>For blog posts, news</Text>
        </VStack>
      </Card>
      <Card as="section" variant="flat">
        <VStack p="12" gap="4" alignItems="flex-start">
          <Box as="code" fontSize="14" color="blue.50">
            section
          </Box>
          <Text>For grouped content</Text>
        </VStack>
      </Card>
      <Card as="aside" variant="ghost">
        <VStack p="12" gap="4" alignItems="flex-start">
          <Box as="code" fontSize="14" color="blue.50">
            aside
          </Box>
          <Text>For supplementary content</Text>
        </VStack>
      </Card>
    </Grid>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ie=(re=F.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var le,se,oe;B.parameters={...B.parameters,docs:{...(le=B.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: () => <Grid w="full" h="full" position="relative" placeContent="center" alignItems="center" justifyItems="center" gap="16">
      <Card p={{
      base: '56',
      xs: '40',
      sm: '24',
      md: '16'
    }} variant={{
      base: 'sunken',
      xs: 'flat',
      sm: 'default'
    }}>
        Conditional Card
      </Card>
      <VStack gap="4">
        <Text textAlign="center" textStyle="mono.sm" _after={{
        display: 'inline',
        content: {
          base: '"56"',
          xs: '"40"',
          sm: '"24"',
          md: '"16"'
        },
        color: 'text.bold',
        fontWeight: 'bold'
      }}>
          Padding:{' '}
        </Text>
        <Text textAlign="center" textStyle="mono.sm" _after={{
        display: 'inline',
        content: {
          base: '"sunken"',
          xs: '"flat"',
          sm: '"default"'
        },
        color: 'text.bold',
        fontWeight: 'bold'
      }}>
          Variant:{' '}
        </Text>
      </VStack>
      <BreakpointIndicator />
    </Grid>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(oe=(se=B.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ce,de,xe;I.parameters={...I.parameters,docs:{...(ce=I.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  name: 'Product Card',
  render: () => <Card overflow="hidden">
      <VStack gap="0">
        <Box bg="blue.50" aspectRatio="wide" w="280" />
        <Flex flexDir="column" p="16" gap="8" alignItems="flex-start" w="full">
          <Heading level="h4">Product Name</Heading>
          <Text>$99.99</Text>
          <Button variant="primary" onClick={buttonClick}>
            Add to Cart
          </Button>
        </Flex>
      </VStack>
    </Card>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(xe=(de=I.parameters)==null?void 0:de.docs)==null?void 0:xe.source}}};var he,pe,ue,me,fe;f.parameters={...f.parameters,docs:{...(he=f.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'Profile',
  render: () => <Card variant="flat">
      <HStack p="16" gap="16">
        <Box bg="blue.60" w="64" h="64" borderRadius="100" display="flex" alignItems="center" justifyContent="center" flexShrink="0">
          <Icon name="user" size="32" fill="icon.inverse" />
        </Box>
        <Flex flexDir="column" alignItems="flex-start" w="full">
          <Heading level="h4">Jane Doe</Heading>
          <Text color="text.muted">Product Designer</Text>
          <Button size="sm" mt="12">
            View Profile
          </Button>
        </Flex>
      </HStack>
    </Card>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ue=(pe=f.parameters)==null?void 0:pe.docs)==null?void 0:ue.source},description:{story:"Profile card",...(fe=(me=f.parameters)==null?void 0:me.docs)==null?void 0:fe.description}}};var ke,ge,Ce,ve,be;k.parameters={...k.parameters,docs:{...(ke=k.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  name: 'Stats Card',
  render: () => <HStack gap="16">
      <Card variant="overlay">
        <VStack p="16" gap="4" alignItems="flex-start">
          <Text color="text.subtlest" fontSize="14">
            Total Users
          </Text>
          <Heading level="h2">12,345</Heading>
          <Text color="text.subtlest" fontSize="14">
            +12% from last month
          </Text>
        </VStack>
      </Card>
      <Card variant="overlay">
        <VStack p="16" gap="4" alignItems="flex-start">
          <Text color="text.subtlest" fontSize="14">
            Revenue
          </Text>
          <Heading level="h2">$54,321</Heading>
          <Text color="text.subtlest" fontSize="14">
            +8% from last month
          </Text>
        </VStack>
      </Card>
    </HStack>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Ce=(ge=k.parameters)==null?void 0:ge.docs)==null?void 0:Ce.source},description:{story:"Stats card",...(be=(ve=k.parameters)==null?void 0:ve.docs)==null?void 0:be.description}}};var je,Se,we,ye,Te;g.parameters={...g.parameters,docs:{...(je=g.parameters)==null?void 0:je.docs,source:{originalSource:`{
  render: () => <Grid gridTemplateColumns="repeat(3, 1fr)" gap="16" w="4xl" p="40">
      {[1, 2, 3, 4, 5, 6].map(cardNumber => <Card key={\`card-\${cardNumber}\`} variant="flat" interactive>
          <VStack p="16" gap="8" alignItems="flex-start">
            <Heading level="h4">Card {cardNumber}</Heading>
            <Text>Card content goes here.</Text>
          </VStack>
        </Card>)}
    </Grid>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(we=(Se=g.parameters)==null?void 0:Se.docs)==null?void 0:we.source},description:{story:"Card grid layout",...(Te=(ye=g.parameters)==null?void 0:ye.docs)==null?void 0:Te.description}}};var He,De,Fe,Be,Ie;C.parameters={...C.parameters,docs:{...(He=C.parameters)==null?void 0:He.docs,source:{originalSource:`{
  name: 'Interactive vs Non-interactive',
  render: args => <VStack gap="24" alignItems="flex-start">
      <div>
        <Box mb="8" fontSize="14" fontWeight="bold">
          Non-Interactive (Content Container)
        </Box>
        <Card>
          <VStack p="16" gap="0" alignItems="flex-start">
            <Heading level="h4">Static Card</Heading>
            <Text>This is a content container. No hover effects.</Text>
            <Button variant="primary" mt="16" onClick={buttonClick}>
              Action Inside
            </Button>
          </VStack>
        </Card>
      </div>
      <div>
        <Box mb="8" fontSize="14" fontWeight="bold">
          Interactive (Clickable Card)
        </Box>
        <Card onClick={args.onClick}>
          <VStack p="16" gap="8" alignItems="flex-start">
            <Heading level="h4">Clickable Card</Heading>
            <Text>The entire card is clickable. Hover to see effects.</Text>
          </VStack>
        </Card>
      </div>
    </VStack>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Fe=(De=C.parameters)==null?void 0:De.docs)==null?void 0:Fe.source},description:{story:"Interactive vs Non-interactive comparison",...(Ie=(Be=C.parameters)==null?void 0:Be.docs)==null?void 0:Ie.description}}};var Ee,Le,Ve,Ae,Pe;v.parameters={...v.parameters,docs:{...(Ee=v.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  args: {
    interactive: false,
    disabled: false,
    children: <CardContent title="Playground Card" description="Adjust the controls to see different variations." />
  }
}`,...(Ve=(Le=v.parameters)==null?void 0:Le.docs)==null?void 0:Ve.source},description:{story:"Interactive playground to test all props",...(Pe=(Ae=v.parameters)==null?void 0:Ae.docs)==null?void 0:Pe.description}}};export{g as CardGrid,y as ClickHandler,B as ConditionalBreakpoints,S as Default,D as Disabled,T as DisabledLinkKeyboard,w as Interactive,C as InteractiveComparison,H as LinkCard,v as Playground,I as ProductCard,f as ProfileCard,F as SemanticElements,k as StatsCard,en as __namedExportsOrder,Ze as default};
