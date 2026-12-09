import{j as t,V as h,H as Xe,B as Ze,r as S,T as et}from"./iframe-DSJ_k2-m.js";import{B as V}from"./Button-BOxnMeTJ.js";import{a as d,b as nt,S as at}from"./SubMenu-BS1zniO8.js";import{S as p,a as y}from"./SplitButton-B1R10xRs.js";import"./preload-helper-Bx88jSaX.js";import"./Spinner-BXvWmxgU.js";import"./FieldContext-CMJeFODt.js";import"./HighlightText-Cuz5Afaa.js";import"./menu-DNQQmCUU.js";import"./useLocale-NScXRBNG.js";import"./FloatingLayerContext-nONH-l2K.js";import"./ListItemGroup-CFBoRKWe.js";import"./Divider-39WyeR7a.js";import"./Checkbox-C5lfCH2x.js";import"./Toggle-DmperUZ0.js";import"./IconButton-B6PvnVNn.js";const{expect:e,fn:z,userEvent:l,waitFor:c,within:m}=__STORYBOOK_MODULE_TEST__,Bt={title:"Components/SplitButton",component:p,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:`A main action joined to a menu of related actions.

- When to use: one action is the usual choice, and a few related actions
  are the other ways to do it, such as "Move to next" with "Choose
  location…" and "Partial move…" in the menu.
- When not to use: for one action, use \`Button\`. When no action is the
  main one, use \`Menu\` with \`trigger={<Button>…</Button>}\`.
- Each half can be disabled on its own, with a reason in a tooltip:
  \`disabledReason\` for the main action and \`menuDisabledReason\` for the
  menu toggle.
- Keyboard: two tab stops. Enter, Space, or the arrow keys on the toggle
  open the menu. Escape closes it and returns focus to the toggle.
- The toggle's accessible name comes from \`menuLabel\`, or from the
  \`moreActions\` label of \`LocaleProvider\`.

\`\`\`tsx
<SplitButton onClick={moveToNext} menuLabel="More move options">
  Move to next: Packing
  <SplitButtonMenu>
    <MenuItem label="Choose location…" onClick={chooseLocation} />
    <MenuItem label="Partial move…" onClick={partialMove} />
  </SplitButtonMenu>
</SplitButton>
\`\`\``}}},argTypes:{variant:{control:"select",options:["standard","primary","cta","hollow","danger"],table:{defaultValue:{summary:"standard"}}},size:{control:"select",options:["sm","md","lg"],table:{defaultValue:{summary:"md"}}},loading:{control:"boolean"},disabledReason:{control:"text"},menuDisabledReason:{control:"text"},menuLabel:{control:"text"}},args:{onClick:z(),children:t.jsxs(t.Fragment,{children:["Move to next: Packing",t.jsxs(y,{children:[t.jsx(d,{label:"Choose location…"}),t.jsx(d,{label:"Partial move…"})]})]})}},F=["standard","primary","cta","hollow","danger"],$=["sm","md","lg"],b=t.jsxs(y,{children:[t.jsx(d,{label:"Choose location…"}),t.jsx(d,{label:"Partial move…"})]}),M={},f={render:()=>t.jsx(h,{gap:"12",alignItems:"start",children:F.map(n=>t.jsxs(p,{variant:n,children:[`Move to next (${n})`,b]},n))}),parameters:{controls:{disable:!0}}},C={render:()=>t.jsx(h,{gap:"12",alignItems:"start",children:$.map(n=>t.jsxs(Xe,{gap:"8",children:[t.jsxs(p,{size:n,children:[`Move to next (${n})`,b]}),t.jsxs(p,{size:n,variant:"primary",children:[`Move to next (${n})`,b]}),t.jsxs(p,{size:n,variant:"hollow",children:[`Move to next (${n})`,b]})]},n))}),parameters:{controls:{disable:!0}}},w={name:"Action Disabled With Reason",render:()=>t.jsx(h,{gap:"12",alignItems:"start",children:F.map(n=>t.jsxs(p,{variant:n,disabledReason:"This is the last location on the route.",children:["Move to next",b]},n))}),parameters:{controls:{disable:!0}}},B={name:"Menu Disabled With Reason",render:()=>t.jsx(h,{gap:"12",alignItems:"start",children:F.map(n=>t.jsxs(p,{variant:n,menuDisabledReason:"You need the Inventory role to choose a location.",children:["Move to next: Packing",b]},n))}),parameters:{controls:{disable:!0}}},x={render:()=>t.jsx(Xe,{gap:"8",children:F.map(n=>t.jsxs(p,{variant:n,loading:!0,children:["Move to next",b]},n))}),parameters:{controls:{disable:!0}}},k={name:"Menu Open",tags:["!autodocs"],render:()=>t.jsx(Ze,{pb:"224",children:t.jsxs(p,{variant:"primary",menuLabel:"More move options",children:["Move to next: Packing",t.jsxs(y,{defaultOpen:!0,children:[t.jsx(d,{label:"Choose location…"}),t.jsx(d,{label:"Partial move…"}),t.jsx(nt,{label:"Undo",divider:!0,children:t.jsx(d,{label:"Move back to Picking"})}),t.jsxs(at,{label:"Send to",children:[t.jsx(d,{label:"Quality hold"}),t.jsx(d,{label:"Rework"})]})]})]})}),parameters:{controls:{disable:!0}},play:async({canvasElement:n})=>{const a=m(n.ownerDocument.body);await e(await a.findByRole("menu")).toBeVisible(),await e(a.getByRole("button",{name:"More move options"})).toHaveAttribute("aria-expanded","true")}},U=["Receiving","Inspection","Picking","Packing","Shipping"],R={name:"Ex: Move to Next",render:function(){const[a,r]=S.useState(2),s=U[a]??"",i=U[a+1];return t.jsxs(h,{gap:"12",alignItems:"start",children:[t.jsx(et,{children:`Job 1042 is at ${s}.`}),t.jsxs(p,{variant:"primary",menuLabel:"More move options",onClick:()=>r(o=>o+1),disabledReason:i?void 0:"This is the last location on the route.",children:[i?`Move to next: ${i}`:"Move to next",t.jsxs(y,{children:[t.jsx(d,{label:"Choose location…"}),t.jsx(d,{label:"Partial move…"}),t.jsx(d,{label:"Start over at Receiving",disabled:a===0,onClick:()=>r(0)})]})]})]})},parameters:{controls:{disable:!0}}},P=z(),N=n=>{const a=n.querySelector('[class*="splitButton__divider"]');if(!(a instanceof HTMLElement))throw new Error("Missing divider.");return a},T={name:"Test: keyboard",tags:["!dev","!autodocs","!snapshot"],render:n=>t.jsxs(p,{...n,children:["Move to next: Packing",t.jsxs(y,{children:[t.jsx(d,{label:"Choose location…",onClick:P}),t.jsx(d,{label:"Partial move…"})]})]}),play:async({args:n,canvasElement:a})=>{const r=m(a),s=m(a.ownerDocument.body);P.mockClear();const i=r.getByRole("button",{name:"Move to next: Packing"}),o=r.getByRole("button",{name:"More actions"});await l.tab(),await e(i).toHaveFocus(),await l.keyboard("{Enter}"),await e(n.onClick).toHaveBeenCalledTimes(1),await l.tab(),await e(o).toHaveFocus(),await e(o).toHaveAttribute("aria-haspopup","menu"),await e(o).toHaveAttribute("aria-expanded","false"),await l.keyboard("{Enter}"),await c(()=>e(s.getByRole("menuitem",{name:"Choose location…"})).toHaveFocus()),await e(o).toHaveAttribute("aria-expanded","true"),await l.keyboard("{ArrowDown}"),await e(s.getByRole("menuitem",{name:"Partial move…"})).toHaveFocus(),await l.keyboard("{Escape}"),await c(()=>e(s.queryByRole("menu")).toBeNull()),await e(o).toHaveFocus(),await e(o).toHaveAttribute("aria-expanded","false"),await l.keyboard("{ArrowDown}"),await c(()=>e(s.getByRole("menuitem",{name:"Choose location…"})).toHaveFocus()),await l.keyboard("{Enter}"),await e(P).toHaveBeenCalledTimes(1),await c(()=>e(s.queryByRole("menu")).toBeNull()),await c(()=>e(o).toHaveFocus()),await e(n.onClick).toHaveBeenCalledTimes(1)}},E={name:"Test: menu opens and closes",tags:["!dev","!autodocs"],render:n=>t.jsxs(h,{gap:"16",alignItems:"start",children:[t.jsx(p,{...n}),t.jsx(et,{children:"Outside the split button"})]}),play:async({args:n,canvasElement:a})=>{const r=m(a),s=m(a.ownerDocument.body),i=r.getByRole("button",{name:"More actions"}),o=i.querySelector("svg");if(!o)throw new Error("Missing the caret.");await e(getComputedStyle(o).transform).toBe("none"),await l.click(i);const u=await s.findByRole("menu");await e(i).toHaveAttribute("aria-expanded","true"),await e(n.onClick).not.toHaveBeenCalled(),await l.unhover(i),await l.hover(i),await new Promise(tt=>setTimeout(tt,500)),await e(s.queryByRole("tooltip")).toBeNull(),await c(()=>e(getComputedStyle(o).transform).toBe("matrix(-1, 0, 0, -1, 0, 0)"));const g=i.getBoundingClientRect(),v=u.getBoundingClientRect();await e(v.top).toBeGreaterThanOrEqual(g.bottom),await e(Math.round(v.right)).toBe(Math.round(g.right)),await l.click(i),await c(()=>e(s.queryByRole("menu")).toBeNull()),await c(()=>e(getComputedStyle(o).transform).toBe("none")),await l.click(i),await s.findByRole("menu"),await l.click(r.getByText("Outside the split button")),await c(()=>e(s.queryByRole("menu")).toBeNull()),await l.click(i),await l.click(await s.findByRole("menuitem",{name:"Partial move…"})),await c(()=>e(s.queryByRole("menu")).toBeNull()),await e(n.onClick).not.toHaveBeenCalled(),await l.unhover(i),i.blur(),await c(()=>e(s.queryByRole("tooltip")).toBeNull())}},H={name:"Test: action disabled, menu works",tags:["!dev","!autodocs"],args:{disabledReason:"This is the last location on the route."},play:async({args:n,canvasElement:a})=>{const r=m(a),s=m(a.ownerDocument.body),i=r.getByRole("button",{name:"Move to next: Packing"}),o=r.getByRole("button",{name:"More actions"});await e(i).toHaveAttribute("aria-disabled","true"),await e(i).toHaveAccessibleDescription("This is the last location on the route."),await e(o).not.toHaveAttribute("aria-disabled","true"),await e(getComputedStyle(N(a)).opacity).toBe(getComputedStyle(i).opacity),await e(getComputedStyle(i).opacity).not.toBe("1"),await l.tab(),await e(i).toHaveFocus(),await l.keyboard("{Enter}"),await l.click(i),await e(n.onClick).not.toHaveBeenCalled(),await l.tab(),await e(o).toHaveFocus(),await l.keyboard("{Enter}"),await s.findByRole("menu"),await l.keyboard("{Escape}"),await c(()=>e(s.queryByRole("menu")).toBeNull()),await l.click(o),await s.findByRole("menu"),await l.keyboard("{Escape}"),await c(()=>e(s.queryByRole("menu")).toBeNull()),await l.unhover(o),o.blur(),await c(()=>e(s.queryByRole("tooltip")).toBeNull())}},A={name:"Test: menu disabled, action works",tags:["!dev","!autodocs"],args:{menuDisabledReason:"You need the Inventory role to choose a location."},render:n=>t.jsx(Ze,{pt:"64",children:t.jsx(p,{...n})}),play:async({args:n,canvasElement:a})=>{const r=m(a),s=m(a.ownerDocument.body),i=r.getByRole("button",{name:"Move to next: Packing"}),o=r.getByRole("button",{name:"More actions"});await e(o).toHaveAttribute("aria-disabled","true"),await e(o).toHaveAttribute("aria-expanded","false"),await e(o).toHaveAccessibleDescription("You need the Inventory role to choose a location."),await e(i).not.toHaveAttribute("aria-disabled","true"),await e(getComputedStyle(N(a)).opacity).toBe(getComputedStyle(o).opacity),await e(getComputedStyle(o).opacity).not.toBe("1"),await l.click(i),await e(n.onClick).toHaveBeenCalledTimes(1),i.focus(),await l.tab(),await e(o).toHaveFocus();for(const g of["{Enter}"," ","{ArrowDown}","{ArrowUp}"])await l.keyboard(g);await l.click(o),await e(s.queryByRole("menu")).toBeNull(),await e(o).toHaveAttribute("aria-expanded","false");const u=await s.findByRole("tooltip");await e(u).toHaveTextContent("You need the Inventory role to choose a location."),await c(()=>e(u.getBoundingClientRect().bottom).toBeLessThanOrEqual(o.getBoundingClientRect().top)),await l.unhover(o),o.blur(),await c(()=>e(s.queryByRole("tooltip")).toBeNull())}},j=z(),I={name:"Test: a disabled reason closes a controlled menu",tags:["!dev","!autodocs","!snapshot"],render:function(a){const[r,s]=S.useState(!1),[i,o]=S.useState(!1);return t.jsxs(h,{gap:"16",alignItems:"start",children:[t.jsxs(p,{...a,menuDisabledReason:i?"Another user is moving this job.":void 0,children:["Move to next: Packing",t.jsx(y,{open:r,onOpenChange:u=>{j(u),s(u)},children:t.jsx(d,{label:"Choose location…"})})]}),t.jsx(V,{onClick:()=>o(u=>!u),children:"Toggle lock"})]})},play:async({canvasElement:n})=>{const a=m(n),r=m(n.ownerDocument.body),s=a.getByRole("button",{name:"More actions"}),i=a.getByRole("button",{name:"Toggle lock"});j.mockClear(),await l.click(s),await r.findByRole("menu"),await e(j).toHaveBeenLastCalledWith(!0),i.click(),await c(()=>e(r.queryByRole("menu")).toBeNull()),await e(j).toHaveBeenLastCalledWith(!1),i.click(),await c(()=>e(s).not.toHaveAttribute("aria-disabled","true")),await e(r.queryByRole("menu")).toBeNull(),await e(s).toHaveAttribute("aria-expanded","false")}},L={name:"Test: a disabled reason closes an uncontrolled menu",tags:["!dev","!autodocs","!snapshot"],render:function(a){const[r,s]=S.useState(!1),[i,o]=S.useState(!0);return t.jsxs(h,{gap:"16",alignItems:"start",children:[t.jsxs(p,{...a,menuLabel:"Open menu",menuDisabledReason:r?"Another user is moving this job.":void 0,children:["Move to next: Packing",t.jsx(y,{children:t.jsx(d,{label:"Choose location…"})})]}),t.jsx(V,{onClick:()=>s(u=>!u),children:"Toggle lock"}),t.jsxs(p,{...a,menuLabel:"Starts disabled",menuDisabledReason:i?"Another user is moving this job.":void 0,children:["Move to next: Shipping",t.jsx(y,{defaultOpen:!0,children:t.jsx(d,{label:"Partial move…"})})]}),t.jsx(V,{onClick:()=>o(u=>!u),children:"Toggle start lock"})]})},play:async({canvasElement:n})=>{const a=m(n),r=m(n.ownerDocument.body),s=a.getByRole("button",{name:"Open menu"}),i=a.getByRole("button",{name:"Toggle lock"}),o=a.getByRole("button",{name:"Starts disabled"});await e(o).toHaveAttribute("aria-disabled","true"),await e(o).toHaveAttribute("aria-expanded","false"),await e(r.queryByRole("menu")).toBeNull(),a.getByRole("button",{name:"Toggle start lock"}).click(),await c(()=>e(o).not.toHaveAttribute("aria-disabled","true")),await e(r.queryByRole("menu")).toBeNull(),await e(o).toHaveAttribute("aria-expanded","false"),await l.click(s),await r.findByRole("menu"),i.click(),await c(()=>e(r.queryByRole("menu")).toBeNull()),await e(s).toHaveAttribute("aria-expanded","false"),i.click(),await c(()=>e(s).not.toHaveAttribute("aria-disabled","true")),await e(r.queryByRole("menu")).toBeNull(),await e(s).toHaveAttribute("aria-expanded","false")}},D={name:"Test: loading is on the action only",tags:["!dev","!autodocs"],args:{loading:!0},play:async({canvasElement:n})=>{const a=m(n),r=a.getByRole("button",{name:"Move to next: Packing"}),s=a.getByRole("button",{name:"More actions"});await e(r).toHaveAttribute("aria-busy","true"),await e(s).not.toHaveAttribute("aria-busy"),await e(getComputedStyle(N(n)).opacity).toBe(getComputedStyle(r).opacity),await e(getComputedStyle(r).opacity).not.toBe("1")}},q={name:"Test: menuLabel names the toggle",tags:["!dev","!autodocs","!snapshot"],args:{menuLabel:"More move options"},play:async({canvasElement:n})=>{const a=m(n);await e(a.getByRole("button",{name:"More move options"})).toBeInTheDocument(),await e(a.queryByRole("button",{name:"More actions"})).toBeNull()}},O={name:"Test: halves share one shape",tags:["!dev","!autodocs"],render:()=>t.jsx(h,{gap:"12",alignItems:"start",children:$.flatMap(n=>["standard","hollow"].map(a=>t.jsxs(p,{size:n,variant:a,"data-testid":`${n}-${a}`,children:["Move to next",b]},`${n}-${a}`)))}),parameters:{controls:{disable:!0}},play:async({canvasElement:n})=>{const a=m(n);for(const r of $)for(const s of["standard","hollow"]){const i=a.getByTestId(`${r}-${s}`),[o,u]=m(i).getAllByRole("button");if(!o||!u)throw new Error("Missing a half.");const g=getComputedStyle(o),v=getComputedStyle(u);await e(g.borderTopRightRadius).toBe("0px"),await e(g.borderBottomRightRadius).toBe("0px"),await e(g.borderRightWidth).toBe("0px"),await e(g.borderTopLeftRadius).not.toBe("0px"),await e(v.borderTopLeftRadius).toBe("0px"),await e(v.borderBottomLeftRadius).toBe("0px"),await e(v.borderLeftWidth).toBe("0px"),await e(v.borderTopRightRadius).not.toBe("0px"),await e(getComputedStyle(N(i)).opacity).toBe("1"),await e(u.getBoundingClientRect().height).toBe(o.getBoundingClientRect().height)}}},xt=["Default","Variants","Sizes","ActionDisabled","MenuDisabled","Loading","MenuOpen","ExMoveToNext","KeyboardBehavior","OpenAndClose","ActionDisabledBehavior","MenuDisabledBehavior","ControlledMenuDisabledBehavior","UncontrolledMenuDisabledBehavior","LoadingBehavior","MenuLabelBehavior","JoinedShape"];var W,_,Y;M.parameters={...M.parameters,docs:{...(W=M.parameters)==null?void 0:W.docs,source:{originalSource:"{}",...(Y=(_=M.parameters)==null?void 0:_.docs)==null?void 0:Y.source}}};var G,K,J;f.parameters={...f.parameters,docs:{...(G=f.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <VStack gap="12" alignItems="start">
      {variants.map(variant => <SplitButton key={variant} variant={variant}>
          {\`Move to next (\${variant})\`}
          {moveMenu}
        </SplitButton>)}
    </VStack>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(J=(K=f.parameters)==null?void 0:K.docs)==null?void 0:J.source}}};var Q,X,Z;C.parameters={...C.parameters,docs:{...(Q=C.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => <VStack gap="12" alignItems="start">
      {sizes.map(size => <HStack key={size} gap="8">
          <SplitButton size={size}>
            {\`Move to next (\${size})\`}
            {moveMenu}
          </SplitButton>
          <SplitButton size={size} variant="primary">
            {\`Move to next (\${size})\`}
            {moveMenu}
          </SplitButton>
          <SplitButton size={size} variant="hollow">
            {\`Move to next (\${size})\`}
            {moveMenu}
          </SplitButton>
        </HStack>)}
    </VStack>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Z=(X=C.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,te,ne,ae,oe;w.parameters={...w.parameters,docs:{...(ee=w.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'Action Disabled With Reason',
  render: () => <VStack gap="12" alignItems="start">
      {variants.map(variant => <SplitButton key={variant} variant={variant} disabledReason="This is the last location on the route.">
          Move to next
          {moveMenu}
        </SplitButton>)}
    </VStack>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ne=(te=w.parameters)==null?void 0:te.docs)==null?void 0:ne.source},description:{story:`The main action is disabled with a reason. The menu still opens, so the
other actions stay available.`,...(oe=(ae=w.parameters)==null?void 0:ae.docs)==null?void 0:oe.description}}};var se,ie,re,le,ce;B.parameters={...B.parameters,docs:{...(se=B.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: 'Menu Disabled With Reason',
  render: () => <VStack gap="12" alignItems="start">
      {variants.map(variant => <SplitButton key={variant} variant={variant} menuDisabledReason="You need the Inventory role to choose a location.">
          Move to next: Packing
          {moveMenu}
        </SplitButton>)}
    </VStack>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(re=(ie=B.parameters)==null?void 0:ie.docs)==null?void 0:re.source},description:{story:"The menu toggle is disabled with a reason. The main action still works.",...(ce=(le=B.parameters)==null?void 0:le.docs)==null?void 0:ce.description}}};var ue,de,pe,me,ge;x.parameters={...x.parameters,docs:{...(ue=x.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  render: () => <HStack gap="8">
      {variants.map(variant => <SplitButton key={variant} variant={variant} loading>
          Move to next
          {moveMenu}
        </SplitButton>)}
    </HStack>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(pe=(de=x.parameters)==null?void 0:de.docs)==null?void 0:pe.source},description:{story:"`loading` shows a spinner on the main action only.",...(ge=(me=x.parameters)==null?void 0:me.docs)==null?void 0:ge.description}}};var he,be,ye,ve,we;k.parameters={...k.parameters,docs:{...(he=k.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'Menu Open',
  // Kept off the docs page: the open menu takes focus when the page loads,
  // so a keyboard user would start inside it. It stays in the sidebar as the
  // one story that shows the real menu.
  tags: ['!autodocs'],
  render: () => <Box pb="224">
      <SplitButton variant="primary" menuLabel="More move options">
        Move to next: Packing
        <SplitButtonMenu defaultOpen>
          <MenuItem label="Choose location…" />
          <MenuItem label="Partial move…" />
          <MenuGroup label="Undo" divider>
            <MenuItem label="Move back to Picking" />
          </MenuGroup>
          <SubMenu label="Send to">
            <MenuItem label="Quality hold" />
            <MenuItem label="Rework" />
          </SubMenu>
        </SplitButtonMenu>
      </SplitButton>
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  },
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByRole('menu')).toBeVisible();
    await expect(body.getByRole('button', {
      name: 'More move options'
    })).toHaveAttribute('aria-expanded', 'true');
  }
}`,...(ye=(be=k.parameters)==null?void 0:be.docs)==null?void 0:ye.source},description:{story:"The menu holds `MenuItem`, `MenuGroup`, and `SubMenu` children. It opens\nbelow the button, aligned to its end. This story opens it with\n`defaultOpen`.",...(we=(ve=k.parameters)==null?void 0:ve.docs)==null?void 0:we.description}}};var Be,xe,ke,Re,Se;R.parameters={...R.parameters,docs:{...(Be=R.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  name: 'Ex: Move to Next',
  render: function Render() {
    const [index, setIndex] = useState(2);
    const current = route[index] ?? '';
    const next = route[index + 1];
    return <VStack gap="12" alignItems="start">
        <Text>{\`Job 1042 is at \${current}.\`}</Text>
        <SplitButton variant="primary" menuLabel="More move options" onClick={() => setIndex(i => i + 1)} disabledReason={next ? undefined : 'This is the last location on the route.'}>
          {next ? \`Move to next: \${next}\` : 'Move to next'}
          <SplitButtonMenu>
            <MenuItem label="Choose location…" />
            <MenuItem label="Partial move…" />
            <MenuItem label="Start over at Receiving" disabled={index === 0} onClick={() => setIndex(0)} />
          </SplitButtonMenu>
        </SplitButton>
      </VStack>;
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ke=(xe=R.parameters)==null?void 0:xe.docs)==null?void 0:ke.source},description:{story:`Use case: the work view's "Move to next". One click moves the job to the
next location on its route. The menu holds the other ways to move. At the
last location, the main action is disabled with a reason, and the menu
still works.`,...(Se=(Re=R.parameters)==null?void 0:Re.docs)==null?void 0:Se.description}}};var Me,fe,Ce;T.parameters={...T.parameters,docs:{...(Me=T.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  name: 'Test: keyboard',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Behavior test only. It looks the same as Default.
  tags: ['!dev', '!autodocs', '!snapshot'],
  render: args => <SplitButton {...args}>
      Move to next: Packing
      <SplitButtonMenu>
        <MenuItem label="Choose location…" onClick={chooseLocation} />
        <MenuItem label="Partial move…" />
      </SplitButtonMenu>
    </SplitButton>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    chooseLocation.mockClear();
    const action = canvas.getByRole('button', {
      name: 'Move to next: Packing'
    });
    const toggle = canvas.getByRole('button', {
      name: 'More actions'
    });

    // Two tab stops: the action, then the toggle.
    await userEvent.tab();
    await expect(action).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.tab();
    await expect(toggle).toHaveFocus();
    await expect(toggle).toHaveAttribute('aria-haspopup', 'menu');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    // Enter opens the menu and focuses the first item.
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: 'Choose location…'
    })).toHaveFocus());
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{ArrowDown}');
    await expect(body.getByRole('menuitem', {
      name: 'Partial move…'
    })).toHaveFocus();

    // Escape closes the menu and returns focus to the toggle.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    await expect(toggle).toHaveFocus();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    // ArrowDown also opens it. Enter on an item runs it and closes the menu.
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: 'Choose location…'
    })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await expect(chooseLocation).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    await waitFor(() => expect(toggle).toHaveFocus());
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...(Ce=(fe=T.parameters)==null?void 0:fe.docs)==null?void 0:Ce.source}}};var Te,Ee,He;E.parameters={...E.parameters,docs:{...(Te=E.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  name: 'Test: menu opens and closes',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  render: args => <VStack gap="16" alignItems="start">
      <SplitButton {...args} />
      <Text>Outside the split button</Text>
    </VStack>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const toggle = canvas.getByRole('button', {
      name: 'More actions'
    });
    const caret = toggle.querySelector('svg');
    if (!caret) throw new Error('Missing the caret.');
    await expect(getComputedStyle(caret).transform).toBe('none');

    // A click on the toggle opens the menu without running the action. The
    // caret turns over while the menu is open.
    await userEvent.click(toggle);
    const menu = await body.findByRole('menu');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(args.onClick).not.toHaveBeenCalled();

    // The toggle's tooltip stays closed while the menu is open, even when
    // the pointer comes back onto the toggle, so it does not cover the menu.
    await userEvent.unhover(toggle);
    await userEvent.hover(toggle);
    // Give a tooltip time to open, so its absence means something.
    await new Promise(resolve => setTimeout(resolve, 500));
    await expect(body.queryByRole('tooltip')).toBeNull();
    await waitFor(() => expect(getComputedStyle(caret).transform).toBe('matrix(-1, 0, 0, -1, 0, 0)'));

    // The menu opens below the button, aligned to its end.
    const toggleBox = toggle.getBoundingClientRect();
    const menuBox = menu.getBoundingClientRect();
    await expect(menuBox.top).toBeGreaterThanOrEqual(toggleBox.bottom);
    await expect(Math.round(menuBox.right)).toBe(Math.round(toggleBox.right));

    // A second click closes it, and the caret turns back.
    await userEvent.click(toggle);
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    await waitFor(() => expect(getComputedStyle(caret).transform).toBe('none'));

    // A click outside closes it.
    await userEvent.click(toggle);
    await body.findByRole('menu');
    await userEvent.click(canvas.getByText('Outside the split button'));
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());

    // Choosing an item closes it.
    await userEvent.click(toggle);
    await userEvent.click(await body.findByRole('menuitem', {
      name: 'Partial move…'
    }));
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    await expect(args.onClick).not.toHaveBeenCalled();

    // End at rest, with no tooltip, for the visual snapshot.
    await userEvent.unhover(toggle);
    toggle.blur();
    await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull());
  }
}`,...(He=(Ee=E.parameters)==null?void 0:Ee.docs)==null?void 0:He.source}}};var Ae,je,Ie;H.parameters={...H.parameters,docs:{...(Ae=H.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  name: 'Test: action disabled, menu works',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  args: {
    disabledReason: 'This is the last location on the route.'
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const action = canvas.getByRole('button', {
      name: 'Move to next: Packing'
    });
    const toggle = canvas.getByRole('button', {
      name: 'More actions'
    });
    await expect(action).toHaveAttribute('aria-disabled', 'true');
    await expect(action).toHaveAccessibleDescription('This is the last location on the route.');
    await expect(toggle).not.toHaveAttribute('aria-disabled', 'true');

    // The divider fades with the disabled action.
    await expect(getComputedStyle(dividerIn(canvasElement)).opacity).toBe(getComputedStyle(action).opacity);
    await expect(getComputedStyle(action).opacity).not.toBe('1');

    // The action stays in the tab order but does nothing.
    await userEvent.tab();
    await expect(action).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(action);
    await expect(args.onClick).not.toHaveBeenCalled();

    // The menu still opens from the keyboard and the pointer.
    await userEvent.tab();
    await expect(toggle).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await body.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    await userEvent.click(toggle);
    await body.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());

    // End at rest, with no tooltip, for the visual snapshot.
    await userEvent.unhover(toggle);
    toggle.blur();
    await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull());
  }
}`,...(Ie=(je=H.parameters)==null?void 0:je.docs)==null?void 0:Ie.source}}};var Le,De,qe;A.parameters={...A.parameters,docs:{...(Le=A.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  name: 'Test: menu disabled, action works',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  args: {
    menuDisabledReason: 'You need the Inventory role to choose a location.'
  },
  // Room above for the tooltip, so it does not flip below.
  render: args => <Box pt="64">
      <SplitButton {...args} />
    </Box>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const action = canvas.getByRole('button', {
      name: 'Move to next: Packing'
    });
    const toggle = canvas.getByRole('button', {
      name: 'More actions'
    });
    await expect(toggle).toHaveAttribute('aria-disabled', 'true');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveAccessibleDescription('You need the Inventory role to choose a location.');
    await expect(action).not.toHaveAttribute('aria-disabled', 'true');

    // The divider fades with the disabled toggle.
    await expect(getComputedStyle(dividerIn(canvasElement)).opacity).toBe(getComputedStyle(toggle).opacity);
    await expect(getComputedStyle(toggle).opacity).not.toBe('1');

    // The action works.
    await userEvent.click(action);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    // The toggle stays in the tab order, but no key or click opens the menu.
    action.focus();
    await userEvent.tab();
    await expect(toggle).toHaveFocus();
    for (const key of ['{Enter}', ' ', '{ArrowDown}', '{ArrowUp}']) {
      await userEvent.keyboard(key);
    }
    await userEvent.click(toggle);
    await expect(body.queryByRole('menu')).toBeNull();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    // The reason shows in the toggle's tooltip, above the toggle, on the
    // same side as the action's reason.
    const tooltip = await body.findByRole('tooltip');
    await expect(tooltip).toHaveTextContent('You need the Inventory role to choose a location.');
    await waitFor(() => expect(tooltip.getBoundingClientRect().bottom).toBeLessThanOrEqual(toggle.getBoundingClientRect().top));

    // End at rest, with no tooltip, for the visual snapshot.
    await userEvent.unhover(toggle);
    toggle.blur();
    await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull());
  }
}`,...(qe=(De=A.parameters)==null?void 0:De.docs)==null?void 0:qe.source}}};var Oe,Fe,Ne;I.parameters={...I.parameters,docs:{...(Oe=I.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  name: 'Test: a disabled reason closes a controlled menu',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Behavior test only. It ends closed and looks like "Test: menu disabled,
  // action works".
  tags: ['!dev', '!autodocs', '!snapshot'],
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    const [locked, setLocked] = useState(false);
    return <VStack gap="16" alignItems="start">
        <SplitButton {...args} menuDisabledReason={locked ? 'Another user is moving this job.' : undefined}>
          Move to next: Packing
          <SplitButtonMenu open={open} onOpenChange={(nextOpen: boolean) => {
          controlledOpenChange(nextOpen);
          setOpen(nextOpen);
        }}>
            <MenuItem label="Choose location…" />
          </SplitButtonMenu>
        </SplitButton>
        <Button onClick={() => setLocked(value => !value)}>
          Toggle lock
        </Button>
      </VStack>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const toggle = canvas.getByRole('button', {
      name: 'More actions'
    });
    const lock = canvas.getByRole('button', {
      name: 'Toggle lock'
    });
    controlledOpenChange.mockClear();
    await userEvent.click(toggle);
    await body.findByRole('menu');
    await expect(controlledOpenChange).toHaveBeenLastCalledWith(true);

    // A reason arrives while the menu is open. A DOM click does not send the
    // pointerdown that would close the menu as an outside press, so only
    // the reason closes it.
    lock.click();
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    await expect(controlledOpenChange).toHaveBeenLastCalledWith(false);

    // The owner closed it, so it stays closed when the reason clears.
    lock.click();
    await waitFor(() => expect(toggle).not.toHaveAttribute('aria-disabled', 'true'));
    await expect(body.queryByRole('menu')).toBeNull();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  }
}`,...(Ne=(Fe=I.parameters)==null?void 0:Fe.docs)==null?void 0:Ne.source}}};var Pe,Ve,$e;L.parameters={...L.parameters,docs:{...(Pe=L.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  name: 'Test: a disabled reason closes an uncontrolled menu',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Behavior test only. It ends closed and looks like "Test: a disabled
  // reason closes a controlled menu".
  tags: ['!dev', '!autodocs', '!snapshot'],
  render: function Render(args) {
    const [locked, setLocked] = useState(false);
    const [startLocked, setStartLocked] = useState(true);
    return <VStack gap="16" alignItems="start">
        <SplitButton {...args} menuLabel="Open menu" menuDisabledReason={locked ? 'Another user is moving this job.' : undefined}>
          Move to next: Packing
          <SplitButtonMenu>
            <MenuItem label="Choose location…" />
          </SplitButtonMenu>
        </SplitButton>
        <Button onClick={() => setLocked(value => !value)}>
          Toggle lock
        </Button>
        <SplitButton {...args} menuLabel="Starts disabled" menuDisabledReason={startLocked ? 'Another user is moving this job.' : undefined}>
          Move to next: Shipping
          <SplitButtonMenu defaultOpen>
            <MenuItem label="Partial move…" />
          </SplitButtonMenu>
        </SplitButton>
        <Button onClick={() => setStartLocked(value => !value)}>
          Toggle start lock
        </Button>
      </VStack>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const toggle = canvas.getByRole('button', {
      name: 'Open menu'
    });
    const lock = canvas.getByRole('button', {
      name: 'Toggle lock'
    });

    // \`defaultOpen\` with a toggle that starts disabled: the menu does not
    // open, and it stays closed after the reason clears.
    const startToggle = canvas.getByRole('button', {
      name: 'Starts disabled'
    });
    await expect(startToggle).toHaveAttribute('aria-disabled', 'true');
    await expect(startToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(body.queryByRole('menu')).toBeNull();
    canvas.getByRole('button', {
      name: 'Toggle start lock'
    }).click();
    await waitFor(() => expect(startToggle).not.toHaveAttribute('aria-disabled', 'true'));
    await expect(body.queryByRole('menu')).toBeNull();
    await expect(startToggle).toHaveAttribute('aria-expanded', 'false');

    // An open uncontrolled menu closes when a reason arrives. A DOM click
    // does not send the pointerdown that would close the menu as an outside
    // press, so only the reason closes it.
    await userEvent.click(toggle);
    await body.findByRole('menu');
    lock.click();
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    // It stays closed after the reason clears.
    lock.click();
    await waitFor(() => expect(toggle).not.toHaveAttribute('aria-disabled', 'true'));
    await expect(body.queryByRole('menu')).toBeNull();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  }
}`,...($e=(Ve=L.parameters)==null?void 0:Ve.docs)==null?void 0:$e.source}}};var ze,Ue,We;D.parameters={...D.parameters,docs:{...(ze=D.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  name: 'Test: loading is on the action only',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  args: {
    loading: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const action = canvas.getByRole('button', {
      name: 'Move to next: Packing'
    });
    const toggle = canvas.getByRole('button', {
      name: 'More actions'
    });
    await expect(action).toHaveAttribute('aria-busy', 'true');
    await expect(toggle).not.toHaveAttribute('aria-busy');

    // The divider fades with the loading action, as Button does.
    await expect(getComputedStyle(dividerIn(canvasElement)).opacity).toBe(getComputedStyle(action).opacity);
    await expect(getComputedStyle(action).opacity).not.toBe('1');
  }
}`,...(We=(Ue=D.parameters)==null?void 0:Ue.docs)==null?void 0:We.source}}};var _e,Ye,Ge;q.parameters={...q.parameters,docs:{...(_e=q.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  name: 'Test: menuLabel names the toggle',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Behavior test only. It looks the same as Default.
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    menuLabel: 'More move options'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: 'More move options'
    })).toBeInTheDocument();
    await expect(canvas.queryByRole('button', {
      name: 'More actions'
    })).toBeNull();
  }
}`,...(Ge=(Ye=q.parameters)==null?void 0:Ye.docs)==null?void 0:Ge.source}}};var Ke,Je,Qe;O.parameters={...O.parameters,docs:{...(Ke=O.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  name: 'Test: halves share one shape',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  render: () => <VStack gap="12" alignItems="start">
      {sizes.flatMap(size => (['standard', 'hollow'] as const).map(variant => <SplitButton key={\`\${size}-\${variant}\`} size={size} variant={variant} data-testid={\`\${size}-\${variant}\`}>
            Move to next
            {moveMenu}
          </SplitButton>))}
    </VStack>,
  parameters: {
    controls: {
      disable: true
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const size of sizes) {
      for (const variant of ['standard', 'hollow']) {
        const root = canvas.getByTestId(\`\${size}-\${variant}\`);
        const [action, toggle] = within(root).getAllByRole('button');
        if (!action || !toggle) throw new Error('Missing a half.');
        const actionStyle = getComputedStyle(action);
        const toggleStyle = getComputedStyle(toggle);

        // Inner corners are square and inner borders are dropped. The outer
        // corners keep the button radius.
        await expect(actionStyle.borderTopRightRadius).toBe('0px');
        await expect(actionStyle.borderBottomRightRadius).toBe('0px');
        await expect(actionStyle.borderRightWidth).toBe('0px');
        await expect(actionStyle.borderTopLeftRadius).not.toBe('0px');
        await expect(toggleStyle.borderTopLeftRadius).toBe('0px');
        await expect(toggleStyle.borderBottomLeftRadius).toBe('0px');
        await expect(toggleStyle.borderLeftWidth).toBe('0px');
        await expect(toggleStyle.borderTopRightRadius).not.toBe('0px');

        // With both halves available, the divider is at full strength.
        await expect(getComputedStyle(dividerIn(root)).opacity).toBe('1');

        // Both halves are the same height.
        await expect(toggle.getBoundingClientRect().height).toBe(action.getBoundingClientRect().height);
      }
    }
  }
}`,...(Qe=(Je=O.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};export{w as ActionDisabled,H as ActionDisabledBehavior,I as ControlledMenuDisabledBehavior,M as Default,R as ExMoveToNext,O as JoinedShape,T as KeyboardBehavior,x as Loading,D as LoadingBehavior,B as MenuDisabled,A as MenuDisabledBehavior,q as MenuLabelBehavior,k as MenuOpen,E as OpenAndClose,C as Sizes,L as UncontrolledMenuDisabledBehavior,f as Variants,xt as __namedExportsOrder,Bt as default};
