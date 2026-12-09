import{j as e,W as D,F as i,T as n,H as I,G as B,V as l,B as c,a as Fe}from"./iframe-DqQey8qT.js";import{B as Ve}from"./BreakpointIndicator-B6q8C1Hi.js";import{B as F}from"./Button-DDw7cYs8.js";import{H as t}from"./Heading-DwQMjFdz.js";import{C as a}from"./Card-BKPbCKi-.js";import"./preload-helper-Bx88jSaX.js";import"./mq.hook-CxpqDHk4.js";import"./breakpoints-DU_5_Zhy.js";import"./Tag-Bu6eWRK7.js";import"./Spinner-BRcgPXHk.js";import"./FieldContext-D_9MjdCi.js";const{expect:s,fn:y,userEvent:H,within:Ae}=__STORYBOOK_MODULE_TEST__,Je={title:"Components/Card",component:a,parameters:{layout:"centered",docs:{description:{component:`Card component for containing content with optional interactivity.

Features:
- Non-interactive by default (renders as div)
- Five visual variants: default, flat, sunken, ghost, overlay
- Polymorphic \`as\` prop for semantic elements (article, section, etc.)
- Interactive mode for clickable cards
- Auto-interactive when href or onClick is provided
- Accessible focus and disabled states`}}},tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","flat","ghost","sunken","overlay"],description:"Visual style variants",table:{defaultValue:{summary:"default"}}},interactive:{control:"boolean",description:"Makes card interactive (clickable). Auto-set when href or onClick provided.",table:{defaultValue:{summary:"false"}}},disabled:{control:"boolean",description:"Disabled state for interactive cards"},href:{control:"text",description:"When provided, card renders as anchor and becomes interactive"},as:{control:"select",options:["div","article","section","aside","button","a"],description:"Semantic element to render as",table:{defaultValue:{summary:"div"}}},children:{control:!1,description:"Card content"}},args:{onClick:y()}},Ie=y(),ze=({title:r,description:u})=>e.jsxs(l,{p:"16",gap:"8",alignItems:"flex-start",children:[e.jsx(t,{level:"h3",children:r}),e.jsx(n,{children:u})]}),g={name:"Static",render:()=>e.jsxs(D,{justifyContent:"center",gap:"24",p:"40",children:[e.jsx(a,{children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Default Card"}),e.jsx(n,{children:"Static card with shadow"})]})}),e.jsx(a,{variant:"flat",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Flat Card"}),e.jsx(n,{children:"Static card with flat style"})]})}),e.jsx(a,{variant:"sunken",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Sunken Card"}),e.jsx(n,{children:"Static with sunken background"})]})}),e.jsx(a,{variant:"ghost",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Ghost Card"}),e.jsx(n,{children:"Static with transparent background"})]})}),e.jsx(a,{variant:"overlay",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Overlay Card"}),e.jsx(n,{children:"Static card with shadow"})]})})]})},k={name:"Interactive",render:r=>e.jsxs(D,{justifyContent:"center",gap:"24",p:"40",children:[e.jsx(a,{onClick:r.onClick,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Default Card"}),e.jsx(n,{children:"Static card with shadow"})]})}),e.jsx(a,{variant:"flat",onClick:r.onClick,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Flat Card"}),e.jsx(n,{children:"Static card with flat style"})]})}),e.jsx(a,{variant:"sunken",onClick:r.onClick,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Sunken Card"}),e.jsx(n,{children:"Static with sunken background"})]})}),e.jsx(a,{variant:"ghost",onClick:r.onClick,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Ghost Card"}),e.jsx(n,{children:"Static with transparent background"})]})})]})},o=y(r=>r.preventDefault()),v={name:"Click Handler",tags:["!dev","!autodocs","!snapshot"],args:{onClick:y()},render:r=>e.jsxs(I,{gap:"16",p:"16",children:[e.jsx(a,{onClick:r.onClick,children:e.jsx(n,{p:"16",children:"Enabled card"})}),e.jsx(a,{onClick:r.onClick,disabled:!0,children:e.jsx(n,{p:"16",children:"Disabled card"})}),e.jsx(a,{href:"#",onClick:o,children:e.jsx(n,{p:"16",children:"Enabled link card"})}),e.jsx(a,{href:"#",onClick:o,disabled:!0,children:e.jsx(n,{p:"16",children:"Disabled link card"})})]}),play:async({args:r,canvasElement:u})=>{const C=Ae(u),V=u.ownerDocument.location;o.mockClear(),await H.click(C.getByRole("button",{name:"Enabled card"})),await s(r.onClick).toHaveBeenCalledTimes(1),await s(C.getByRole("button",{name:"Disabled card"})).toBeDisabled();const A=C.getByRole("link",{name:"Enabled link card"});await s(A).toHaveAttribute("href","#"),await H.click(A),await s(o).toHaveBeenCalledTimes(1);const f=C.getByRole("link",{name:"Disabled link card"});await s(f).not.toHaveAttribute("href"),await s(f).toHaveAttribute("aria-disabled","true"),await s(f).toHaveAttribute("tabindex","0");const Be=V.href;await H.click(f,{pointerEventsCheck:0}),await s(o).toHaveBeenCalledTimes(1),await s(V.href).toBe(Be)}},b={name:"Link Card",render:()=>e.jsx(a,{href:"#link-target",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Link Card"}),e.jsx(n,{children:"Renders as anchor element automatically."})]})})},j={name:"Disabled states",render:()=>e.jsxs(D,{justifyContent:"center",gap:"24",p:"40",children:[e.jsx(a,{disabled:!0,href:"#link-target",children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Default Card"}),e.jsx(n,{children:"Static card with shadow"})]})}),e.jsx(a,{variant:"flat",disabled:!0,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Flat Card"}),e.jsx(n,{children:"Static card with flat style"})]})}),e.jsx(a,{variant:"sunken",disabled:!0,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Sunken Card"}),e.jsx(n,{children:"Static with sunken background"})]})}),e.jsx(a,{variant:"ghost",disabled:!0,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Ghost Card"}),e.jsx(n,{children:"Static with transparent background"})]})}),e.jsx(a,{variant:"overlay",disabled:!0,children:e.jsxs(i,{flexDir:"column",p:"16",children:[e.jsx(t,{level:"h3",children:"Overlay Card"}),e.jsx(n,{children:"Static card with shadow"})]})})]})},S={render:()=>e.jsxs(B,{gridTemplateColumns:"repeat(3, 1fr)",gap:"16",children:[e.jsx(a,{as:"article",children:e.jsxs(l,{p:"12",gap:"4",alignItems:"flex-start",children:[e.jsx(c,{as:"code",fontSize:"14",color:"blue.50",children:"article"}),e.jsx(n,{children:"For blog posts, news"})]})}),e.jsx(a,{as:"section",variant:"flat",children:e.jsxs(l,{p:"12",gap:"4",alignItems:"flex-start",children:[e.jsx(c,{as:"code",fontSize:"14",color:"blue.50",children:"section"}),e.jsx(n,{children:"For grouped content"})]})}),e.jsx(a,{as:"aside",variant:"ghost",children:e.jsxs(l,{p:"12",gap:"4",alignItems:"flex-start",children:[e.jsx(c,{as:"code",fontSize:"14",color:"blue.50",children:"aside"}),e.jsx(n,{children:"For supplementary content"})]})})]}),parameters:{controls:{disable:!0}}},w={render:()=>e.jsxs(B,{w:"full",h:"full",position:"relative",placeContent:"center",alignItems:"center",justifyItems:"center",gap:"16",children:[e.jsx(a,{p:{base:"56",xs:"40",sm:"24",md:"16"},variant:{base:"sunken",xs:"flat",sm:"default"},children:"Conditional Card"}),e.jsxs(l,{gap:"4",children:[e.jsxs(n,{textAlign:"center",textStyle:"mono.sm",_after:{display:"inline",content:{base:'"56"',xs:'"40"',sm:'"24"',md:'"16"'},color:"text.bold",fontWeight:"bold"},children:["Padding:"," "]}),e.jsxs(n,{textAlign:"center",textStyle:"mono.sm",_after:{display:"inline",content:{base:'"sunken"',xs:'"flat"',sm:'"default"'},color:"text.bold",fontWeight:"bold"},children:["Variant:"," "]})]}),e.jsx(Ve,{})]}),parameters:{controls:{disable:!0}}},T={name:"Product Card",render:()=>e.jsx(a,{overflow:"hidden",children:e.jsxs(l,{gap:"0",children:[e.jsx(c,{bg:"blue.50",aspectRatio:"wide",w:"280"}),e.jsxs(i,{flexDir:"column",p:"16",gap:"8",alignItems:"flex-start",w:"full",children:[e.jsx(t,{level:"h4",children:"Product Name"}),e.jsx(n,{children:"$99.99"}),e.jsx(F,{variant:"primary",onClick:Ie,children:"Add to Cart"})]})]})}),parameters:{controls:{disable:!0}}},d={name:"Profile",render:()=>e.jsx(a,{variant:"flat",children:e.jsxs(I,{p:"16",gap:"16",children:[e.jsx(c,{bg:"blue.60",w:"64",h:"64",borderRadius:"100",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:"0",children:e.jsx(Fe,{name:"user",size:"32",fill:"icon.inverse"})}),e.jsxs(i,{flexDir:"column",alignItems:"flex-start",w:"full",children:[e.jsx(t,{level:"h4",children:"Jane Doe"}),e.jsx(n,{color:"text.muted",children:"Product Designer"}),e.jsx(F,{size:"sm",mt:"12",children:"View Profile"})]})]})}),parameters:{controls:{disable:!0}}},x={name:"Stats Card",render:()=>e.jsxs(I,{gap:"16",children:[e.jsx(a,{variant:"overlay",children:e.jsxs(l,{p:"16",gap:"4",alignItems:"flex-start",children:[e.jsx(n,{color:"text.subtlest",fontSize:"14",children:"Total Users"}),e.jsx(t,{level:"h2",children:"12,345"}),e.jsx(n,{color:"text.subtlest",fontSize:"14",children:"+12% from last month"})]})}),e.jsx(a,{variant:"overlay",children:e.jsxs(l,{p:"16",gap:"4",alignItems:"flex-start",children:[e.jsx(n,{color:"text.subtlest",fontSize:"14",children:"Revenue"}),e.jsx(t,{level:"h2",children:"$54,321"}),e.jsx(n,{color:"text.subtlest",fontSize:"14",children:"+8% from last month"})]})})]}),parameters:{controls:{disable:!0}}},h={render:()=>e.jsx(B,{gridTemplateColumns:"repeat(3, 1fr)",gap:"16",w:"4xl",p:"40",children:[1,2,3,4,5,6].map(r=>e.jsx(a,{variant:"flat",interactive:!0,children:e.jsxs(l,{p:"16",gap:"8",alignItems:"flex-start",children:[e.jsxs(t,{level:"h4",children:["Card ",r]}),e.jsx(n,{children:"Card content goes here."})]})},`card-${r}`))}),parameters:{controls:{disable:!0}}},p={name:"Interactive vs Non-interactive",render:r=>e.jsxs(l,{gap:"24",alignItems:"flex-start",children:[e.jsxs("div",{children:[e.jsx(c,{mb:"8",fontSize:"14",fontWeight:"bold",children:"Non-Interactive (Content Container)"}),e.jsx(a,{children:e.jsxs(l,{p:"16",gap:"0",alignItems:"flex-start",children:[e.jsx(t,{level:"h4",children:"Static Card"}),e.jsx(n,{children:"This is a content container. No hover effects."}),e.jsx(F,{variant:"primary",mt:"16",onClick:Ie,children:"Action Inside"})]})})]}),e.jsxs("div",{children:[e.jsx(c,{mb:"8",fontSize:"14",fontWeight:"bold",children:"Interactive (Clickable Card)"}),e.jsx(a,{onClick:r.onClick,children:e.jsxs(l,{p:"16",gap:"8",alignItems:"flex-start",children:[e.jsx(t,{level:"h4",children:"Clickable Card"}),e.jsx(n,{children:"The entire card is clickable. Hover to see effects."})]})})]})]}),parameters:{controls:{disable:!0}}},m={args:{interactive:!1,disabled:!1,children:e.jsx(ze,{title:"Playground Card",description:"Adjust the controls to see different variations."})}},Me=["Default","Interactive","ClickHandler","LinkCard","Disabled","SemanticElements","ConditionalBreakpoints","ProductCard","ProfileCard","StatsCard","CardGrid","InteractiveComparison","Playground"];var z,E,P;g.parameters={...g.parameters,docs:{...(z=g.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(P=(E=g.parameters)==null?void 0:E.docs)==null?void 0:P.source}}};var R,W,G;k.parameters={...k.parameters,docs:{...(R=k.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(G=(W=k.parameters)==null?void 0:W.docs)==null?void 0:G.source}}};var L,N,_;v.parameters={...v.parameters,docs:{...(L=v.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(_=(N=v.parameters)==null?void 0:N.docs)==null?void 0:_.source}}};var O,$,U;b.parameters={...b.parameters,docs:{...(O=b.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Link Card',
  render: () => <Card href="#link-target">
      <Flex flexDir="column" p={'16'}>
        <Heading level="h3">Link Card</Heading>
        <Text>Renders as anchor element automatically.</Text>
      </Flex>
    </Card>
}`,...(U=($=b.parameters)==null?void 0:$.docs)==null?void 0:U.source}}};var J,M,K;j.parameters={...j.parameters,docs:{...(J=j.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
}`,...(K=(M=j.parameters)==null?void 0:M.docs)==null?void 0:K.source}}};var Y,q,Q;S.parameters={...S.parameters,docs:{...(Y=S.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(Q=(q=S.parameters)==null?void 0:q.docs)==null?void 0:Q.source}}};var X,Z,ee;w.parameters={...w.parameters,docs:{...(X=w.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...(ee=(Z=w.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ne,ae,te;T.parameters={...T.parameters,docs:{...(ne=T.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(te=(ae=T.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};var re,ie,le,se,ce;d.parameters={...d.parameters,docs:{...(re=d.parameters)==null?void 0:re.docs,source:{originalSource:`{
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
}`,...(le=(ie=d.parameters)==null?void 0:ie.docs)==null?void 0:le.source},description:{story:"Profile card",...(ce=(se=d.parameters)==null?void 0:se.docs)==null?void 0:ce.description}}};var oe,de,xe,he,pe;x.parameters={...x.parameters,docs:{...(oe=x.parameters)==null?void 0:oe.docs,source:{originalSource:`{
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
}`,...(xe=(de=x.parameters)==null?void 0:de.docs)==null?void 0:xe.source},description:{story:"Stats card",...(pe=(he=x.parameters)==null?void 0:he.docs)==null?void 0:pe.description}}};var me,ue,Ce,fe,ge;h.parameters={...h.parameters,docs:{...(me=h.parameters)==null?void 0:me.docs,source:{originalSource:`{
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
}`,...(Ce=(ue=h.parameters)==null?void 0:ue.docs)==null?void 0:Ce.source},description:{story:"Card grid layout",...(ge=(fe=h.parameters)==null?void 0:fe.docs)==null?void 0:ge.description}}};var ke,ve,be,je,Se;p.parameters={...p.parameters,docs:{...(ke=p.parameters)==null?void 0:ke.docs,source:{originalSource:`{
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
}`,...(be=(ve=p.parameters)==null?void 0:ve.docs)==null?void 0:be.source},description:{story:"Interactive vs Non-interactive comparison",...(Se=(je=p.parameters)==null?void 0:je.docs)==null?void 0:Se.description}}};var we,Te,ye,He,De;m.parameters={...m.parameters,docs:{...(we=m.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    interactive: false,
    disabled: false,
    children: <CardContent title="Playground Card" description="Adjust the controls to see different variations." />
  }
}`,...(ye=(Te=m.parameters)==null?void 0:Te.docs)==null?void 0:ye.source},description:{story:"Interactive playground to test all props",...(De=(He=m.parameters)==null?void 0:He.docs)==null?void 0:De.description}}};export{h as CardGrid,v as ClickHandler,w as ConditionalBreakpoints,g as Default,j as Disabled,k as Interactive,p as InteractiveComparison,b as LinkCard,m as Playground,T as ProductCard,d as ProfileCard,S as SemanticElements,x as StatsCard,Me as __namedExportsOrder,Je as default};
