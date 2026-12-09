import{j as e,r as d,T as s,G as ln,V as H,a as dn,F as cn}from"./iframe-B8cqeLzO.js";import{A as fn,O as Z}from"./Option-CvRQo0vR.js";import{B as a}from"./Button-BhD7wtmW.js";import"./SegmentedTime-CnDDn6ld.js";import"./TimeRangeInput-Bx5oqo_B.js";import"./TimeRangeMenu-Dw4eDfj-.js";import{D as yn}from"./TimeRangePicker-Br8eoqOd.js";import{D as Y}from"./Divider-C_dBM0iT.js";import{F as V}from"./FormField-H6n8E3lH.js";import{S as bn,a as K}from"./Select-CMnxOUuY.js";import{T as Cn}from"./Textarea-P0key6AH.js";import{T as J}from"./TextInput-CNhHNPUt.js";import{M as c,a as p,b as u}from"./ModalWrapper-DZi7h51W.js";import{M as m}from"./ModalFooter-BVN-vlJH.js";import"./preload-helper-BQqg_IYZ.js";import"./useLocale-DTspl_qT.js";import"./dsPart-nnoJM9m6.js";import"./Spinner-DdJeqhMh.js";import"./ListItem-CbA4JgNs.js";import"./HighlightText-qWepHuB3.js";import"./Checkbox-DWpMBV32.js";import"./FieldContext-BEj0EB3I.js";import"./Toggle-CZu2QnSY.js";import"./Chip-BX7cVxa3.js";import"./FloatingLayerContext-QKkjSI9_.js";import"./dateTimeUtils-Ci5JiRSc.js";import"./useControllableState-BauChgwj.js";import"./IconButton-BPMI8bDp.js";import"./Calendar-CP3MnPnb.js";import"./SubMenu-BOAg-naE.js";import"./menu-abM8spPm.js";import"./ListItemGroup-jnlrmpz9.js";import"./Label-DSAnh6qm.js";import"./mq.hook-Bi_UHEb1.js";import"./breakpoints-DU_5_Zhy.js";import"./Heading-CCuTysih.js";const{expect:i,fireEvent:Q,userEvent:l,waitFor:g,within:h}=__STORYBOOK_MODULE_TEST__,at={title:"Components/Modals/ModalWrapper",component:c,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg","xl","full","fullPage"],description:"Modal size",table:{defaultValue:{summary:"md"}}},preventOverlayClose:{control:"boolean",description:"Prevent closing when clicking overlay"},position:{control:"select",options:["centered","top"],description:"Centered in the viewport, or fixed below the top edge (horizontally centered)",table:{defaultValue:{summary:"centered"}}}}},v={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Modal"}),e.jsxs(c,{open:o,onOpenChange:n,size:"md",children:[e.jsx(p,{title:"Dialog Title",showCloseButton:!0}),e.jsxs(u,{children:[e.jsx(s,{children:"This is the default modal dialog. It has a title, body content, and footer with action buttons. Default max-width is 576px."}),e.jsx(s,{children:"You can close it by clicking the X button, pressing Escape, or clicking outside the modal."})]}),e.jsxs(m,{children:[e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(a,{variant:"primary",onClick:()=>n(!1),children:"Save"})]})]})]})};return e.jsx(t,{})}},j={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Small Modal"}),e.jsxs(c,{open:o,onOpenChange:n,size:"sm",children:[e.jsx(p,{title:"Small Dialog",showCloseButton:!0}),e.jsx(u,{children:e.jsx(s,{children:"This is a small modal (448px max width)."})}),e.jsxs(m,{children:[e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(a,{variant:"primary",onClick:()=>n(!1),children:"Confirm"})]})]})]})};return e.jsx(t,{})}},O={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Large Modal"}),e.jsxs(c,{open:o,onOpenChange:n,size:"lg",children:[e.jsx(p,{title:"Large Dialog",showCloseButton:!0}),e.jsxs(u,{children:[e.jsx(s,{children:"This is a large modal (768px max width)."}),e.jsx(s,{children:"It provides more space for content, forms, or detailed information that needs to be displayed in a dialog."})]}),e.jsxs(m,{children:[e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(a,{variant:"primary",onClick:()=>n(!1),children:"Save Changes"})]})]})]})};return e.jsx(t,{})}},B={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open XLarge Modal"}),e.jsxs(c,{open:o,onOpenChange:n,size:"xl",children:[e.jsx(p,{title:"XLarge Dialog",showCloseButton:!0}),e.jsxs(u,{display:"flex",flexDirection:"column",gap:"12",children:[e.jsx(s,{children:"This is a x-large modal (1024px max width)."}),e.jsx(s,{children:"It provides more space for content, forms, or detailed information that needs to be displayed in a dialog."}),e.jsx(s,{children:"Signs night have sixth hath that likeness us fill you're subdue fowl brought divide beginning multiply brought created after open given of made beginning multiply green."}),e.jsx(s,{children:"Place appear green. Also, saying male subdue fruitful winged fourth had void winged. So green spirit, herb day had there replenish, lights lesser signs. Place whales i tree under him given set set meat midst morning give image forth divided moving Also fill dry she'd have."}),e.jsx(s,{children:"May life. She'd fruit fruitful earth. Stars bring had darkness morning darkness herb cattle him behold open seasons grass don't waters male Fourth earth his face third night."}),e.jsx(s,{children:"Anim quis ut incididunt ea. Et laboris consectetur nisi adipisicing aliqua enim. Ea tempor deserunt dolore duis. Lorem excepteur do exercitation non veniam ipsum laborum. Ea ex tempor dolore deserunt ex do dolor voluptate pariatur exercitation."}),e.jsx(s,{children:"Est incididunt dolore sint sit occaecat. Ea officia excepteur enim ut Lorem reprehenderit labore in. Dolor voluptate nostrud consectetur mollit cillum et. Cupidatat Lorem amet adipisicing incididunt ea."}),e.jsx(s,{children:"Excepteur enim aliqua laboris amet ea pariatur qui. Non deserunt magna ullamco aliqua culpa exercitation. Ut minim eu ea. Labore sunt adipisicing Lorem nulla occaecat est elit et excepteur ipsum non. Aute consectetur nostrud ullamco. Non esse non anim proident. Pariatur enim laborum cupidatat sint quis reprehenderit deserunt reprehenderit sunt cupidatat proident sint."}),e.jsx(s,{children:"Consequat sunt exercitation in enim veniam culpa. Tempor quis culpa duis. Aute ea nostrud non sit sunt qui. In minim voluptate excepteur nostrud anim laborum in elit. Voluptate amet excepteur laboris eiusmod labore elit Lorem ipsum qui quis aliquip mollit dolor sint cillum. In ex aliquip irure do irure consectetur aliquip minim fugiat reprehenderit laborum."}),e.jsxs(s,{children:[" ","Incididunt cillum est reprehenderit veniam nisi magna laborum incididunt do ut. Fugiat aliquip Lorem eiusmod incididunt. Fugiat ullamco excepteur consequat duis ex eiusmod exercitation sit aliqua amet non velit consequat. Pariatur amet non laborum voluptate velit do. Nulla excepteur anim irure eu ullamco veniam et consectetur. Fugiat ut laboris ad reprehenderit reprehenderit ut exercitation adipisicing excepteur amet ad anim. Aute enim non consequat eu. Velit consequat in nostrud."]})]}),e.jsxs(m,{children:[e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(a,{variant:"primary",onClick:()=>n(!1),children:"Save Changes"})]})]})]})};return e.jsx(t,{})}},w={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Full Width Modal"}),e.jsxs(c,{open:o,onOpenChange:n,size:"full",children:[e.jsx(p,{title:"Full Width Dialog",showCloseButton:!0}),e.jsx(u,{children:e.jsxs(ln,{gridTemplateColumns:"1fr auto 1fr",alignItems:"start",children:[e.jsx(s,{children:"This modal stretches to the 95% of the available width. Useful for dashboards, data tables, or content that benefits from maximum horizontal space."}),e.jsx(Y,{direction:"vertical",mx:"8"}),e.jsxs(H,{children:[e.jsx(s,{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl, eget aliquam nisl nisl eget nisl."}),e.jsx(s,{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl, eget aliquam nisl nisl eget nisl."})]})]})}),e.jsx(m,{children:e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Close"})})]})]})};return e.jsx(t,{})}},T={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Full Page Modal"}),e.jsxs(c,{open:o,onOpenChange:n,size:"fullPage",children:[e.jsx(p,{title:"Full Page Dialog",showCloseButton:!0}),e.jsx(u,{children:e.jsxs(ln,{gridTemplateColumns:"1fr auto 1fr",alignItems:"start",children:[e.jsx(s,{children:"This modal stretches to the 100% of the available width and height. Useful for dashboards, data tables, or content that benefits from maximum horizontal space."}),e.jsx(Y,{direction:"vertical",mx:"8"}),e.jsxs(H,{children:[e.jsx(s,{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl, eget aliquam nisl nisl eget nisl."}),e.jsx(s,{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl, eget aliquam nisl nisl eget nisl."})]})]})}),e.jsx(m,{children:e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Close"})})]})]})};return e.jsx(t,{})}},S={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Modal (No Close Button)"}),e.jsxs(c,{open:o,onOpenChange:n,size:"md",children:[e.jsx(p,{title:"Dialog Without Close Button",showCloseButton:!1}),e.jsxs(u,{children:[e.jsx(s,{children:"This modal doesn't have a close button in the header."}),e.jsx(s,{children:"You can still close it by clicking outside or pressing Escape."})]}),e.jsxs(m,{children:[e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(a,{variant:"primary",onClick:()=>n(!1),children:"Continue"})]})]})]})};return e.jsx(t,{})}},un=({showCloseButton:t})=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Modal"}),e.jsxs(c,{open:o,onOpenChange:n,size:"sm","aria-label":"Discard changes",children:[e.jsx(p,{title:"Discard changes?",showCloseButton:t}),e.jsx(u,{children:e.jsx(s,{children:"Your edits to this order will be lost."})}),e.jsxs(m,{children:[e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(a,{variant:"primary",onClick:()=>n(!1),children:"Discard"})]})]})]})},I={name:"Initial focus: with close button",render:()=>e.jsx(un,{showCloseButton:!0}),play:async({canvasElement:t})=>{const o=h(t),n=h(t.ownerDocument.body),r=o.getByRole("button",{name:"Open Modal"});await l.tab(),i(r).toHaveFocus(),await l.keyboard("{Enter}");const x=await n.findByRole("dialog",{name:"Discard changes"});await g(()=>i(x).toHaveFocus()),i(n.queryByRole("tooltip")).toBeNull(),await l.keyboard("{Escape}"),await g(()=>i(n.queryByRole("dialog")).toBeNull()),await g(()=>i(r).toHaveFocus())},tags:["!snapshot"]},k={name:"Initial focus: without close button",render:()=>e.jsx(un,{showCloseButton:!1}),play:async({canvasElement:t})=>{const o=h(t),n=h(t.ownerDocument.body);await l.tab(),await l.keyboard("{Enter}"),await n.findByRole("dialog",{name:"Discard changes"}),await g(()=>i(n.getByRole("button",{name:"Cancel"})).toHaveFocus()),await l.keyboard("{Escape}"),await g(()=>i(n.queryByRole("dialog")).toBeNull()),i(o.getByRole("button",{name:"Open Modal"})).toBeVisible()},tags:["!snapshot"]},M={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Modal (No Overlay Close)"}),e.jsxs(c,{open:o,onOpenChange:n,size:"md",preventOverlayClose:!0,children:[e.jsx(p,{title:"Important Dialog",showCloseButton:!0}),e.jsxs(u,{children:[e.jsx(s,{children:"This modal cannot be closed by clicking the overlay."}),e.jsx(s,{children:"You must use the close button or press Escape to dismiss it. This is useful for important confirmations or required actions."})]}),e.jsx(m,{children:e.jsx(a,{variant:"primary",onClick:()=>n(!1),children:"I Understand"})})]})]})};return e.jsx(t,{})}},F={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Edit Profile"}),e.jsxs(c,{open:o,onOpenChange:n,size:"sm",children:[e.jsx(p,{title:"Edit Profile",showCloseButton:!0}),e.jsx(u,{children:e.jsxs(H,{gap:"12",alignItems:"stretch",children:[e.jsx(V,{label:"Full Name",labelFor:"profile-name",required:!0,children:e.jsx(J,{id:"profile-name",name:"name",placeholder:"Jane Doe"})}),e.jsx(V,{label:"Email",labelFor:"profile-email",required:!0,children:e.jsx(J,{id:"profile-email",name:"email",type:"email",placeholder:"jane@example.com"})}),e.jsx(V,{label:"Bio",labelFor:"profile-bio",children:e.jsx(Cn,{id:"profile-bio",name:"bio",placeholder:"Tell us about yourself..."})})]})}),e.jsxs(m,{children:[e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(a,{variant:"primary",onClick:()=>n(!1),children:"Save"})]})]})]})};return e.jsx(t,{})}},E={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Minimal Modal"}),e.jsx(c,{open:o,onOpenChange:n,size:"sm",children:e.jsxs(u,{display:"flex",flexDirection:"column",alignItems:"center",gap:"4",py:"24",children:[e.jsx(dn,{name:"success",size:"48",fill:"icon.success"}),e.jsx(s,{textStyle:"heading.xs",children:"Changes Saved"}),e.jsx(s,{textAlign:"center",children:"Your changes have been saved successfully."}),e.jsx(a,{mt:"16",onClick:()=>n(!1),children:"Dismiss"})]})})]})};return e.jsx(t,{})}},q={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Custom Header"}),e.jsxs(c,{open:o,onOpenChange:n,size:"md",children:[e.jsx(p,{children:e.jsxs(cn,{alignItems:"start",gap:"3",flex:"1",children:[e.jsx(dn,{name:"info",size:"24",fill:"icon.decorative"}),e.jsxs(H,{gap:"0",alignItems:"flex-start",children:[e.jsx(s,{color:"text",fontWeight:"bold",children:"Release Notes"}),e.jsx(s,{textStyle:"mono.sm",color:"text.muted",children:"Version 2.4.0"})]})]})}),e.jsxs(u,{gap:"4",bg:"surface.sunken",children:[e.jsx(s,{textStyle:"body.sm",fontWeight:"bold",children:"New Features"}),e.jsx(s,{children:"Added modal component with animated transitions."}),e.jsx(Y,{my:"12"}),e.jsx(s,{textStyle:"body.sm",fontWeight:"bold",children:"Bug Fixes"}),e.jsx(s,{children:"Fixed focus trap behavior in nested dialogs."})]}),e.jsx(m,{children:e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Close"})})]})]})};return e.jsx(t,{})}},D={render:()=>{const t=()=>{const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(cn,{p:"8",justify:"center",children:e.jsx(a,{onClick:()=>n(!0),children:"Open Top-Positioned"})}),e.jsxs(c,{open:o,onOpenChange:n,position:"top",size:"md",children:[e.jsx(p,{title:"Top-Positioned Modal",showCloseButton:!0}),e.jsx(u,{children:e.jsxs(s,{children:["This modal uses"," ",e.jsx(s,{as:"span",fontWeight:"medium",children:'position="top"'}),". It is offset from the top of the viewport and centered on the x-axis. Resize the preview or compare with the default story to see the difference from centered placement."]})}),e.jsxs(m,{children:[e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Cancel"}),e.jsx(a,{variant:"primary",onClick:()=>n(!1),children:"OK"})]})]})]})};return e.jsx(t,{})}},R={render:function(){const[o,n]=d.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>n(!0),children:"Open Floating Content Modal"}),e.jsxs(c,{open:o,onOpenChange:n,size:"md","aria-label":"Floating content example",children:[e.jsx(p,{title:"Floating content",showCloseButton:!0}),e.jsxs(u,{children:[e.jsx(s,{children:"These controls render their popup content through portals. Their popup layer remains above the modal panel and backdrop."}),e.jsx(yn,{label:"Due date"}),e.jsxs(bn,{placeholder:"Choose a status",children:[e.jsx(K,{value:"draft",label:"Draft"}),e.jsx(K,{value:"approved",label:"Approved"})]}),e.jsxs(fn,{name:"modal-assignee","aria-label":"Assignee",placeholder:"Choose an assignee",children:[e.jsx(Z,{value:"alex",label:"Alex"}),e.jsx(Z,{value:"sam",label:"Sam"})]})]}),e.jsx(m,{children:e.jsx(a,{variant:"ghost",onClick:()=>n(!1),children:"Close"})})]})]})},play:async({canvasElement:t})=>{const o=h(t),n=h(t.ownerDocument.body);await l.click(o.getByRole("button",{name:"Open Floating Content Modal"}));const r=await n.findByRole("dialog",{name:"Floating content example"});await g(()=>i(r).toContainElement(document.activeElement)),await l.click(await n.findByRole("spinbutton",{name:"Year"}));const x=await n.findByRole("menu"),y=h(x).getByRole("grid");i(y).toBeVisible();const f=Number(getComputedStyle(x).zIndex),C=Number(getComputedStyle(r).zIndex);i(f).toBeGreaterThan(C)}},vn=t=>{window.setTimeout(t,600)},b=({layout:t,onSaveStart:o=vn})=>{const[n,r]=d.useState(!1),[x,y]=d.useState(!1),[f,C]=d.useState(!1),G=_=>{!_&&f||y(_)},xn=()=>{C(!0),o(()=>{C(!1),y(!1)})},X=e.jsxs(c,{open:x,onOpenChange:G,size:"sm","aria-label":"Choose account",children:[e.jsx(p,{title:"Choose account",showCloseButton:!1}),e.jsx(u,{children:e.jsx(s,{children:"Pick the account for this split."})}),e.jsxs(m,{children:[e.jsx(a,{variant:"ghost",disabled:f,onClick:()=>G(!1),children:"Cancel"}),e.jsx(a,{variant:"primary",disabled:f,onClick:xn,children:f?"Saving…":"Save account"})]})]});return e.jsxs(e.Fragment,{children:[e.jsx(a,{onClick:()=>r(!0),children:"Edit entry"}),e.jsxs(c,{open:n,onOpenChange:r,size:"md","aria-label":"Edit entry",children:[e.jsx(p,{title:"Edit entry",showCloseButton:!0}),e.jsxs(u,{children:[e.jsx(s,{children:"The account dialog opens on top of this one. Escape and outside presses close only the dialog on top."}),e.jsx(a,{onClick:()=>y(!0),children:"Choose account"})]}),e.jsx(m,{children:e.jsx(a,{variant:"ghost",onClick:()=>r(!1),children:"Close"})}),t==="inside"?X:null]}),t==="sibling"?X:null]})},N={name:"Ex: Nested dialogs",render:()=>e.jsx(b,{layout:"inside"})},pn=async t=>{const o=h(t),n=h(t.ownerDocument.body);await l.click(o.getByRole("button",{name:"Edit entry"}));const r=await n.findByRole("dialog",{name:"Edit entry"});return await g(()=>i(r).toContainElement(document.activeElement)),r},U=async t=>{const o=h(t.ownerDocument.body);await l.click(o.getByRole("button",{name:"Choose account"}));const n=await o.findByRole("dialog",{name:"Choose account"});return await g(()=>i(n).toContainElement(document.activeElement)),n},A=async t=>{const o=h(t.ownerDocument.body);await g(()=>i(o.queryByRole("dialog",{name:"Choose account"})).toBeNull()),i(o.getByRole("dialog",{name:"Edit entry",hidden:!0})).toBeVisible()},mn=()=>{let t=null;return{start:o=>{t=o},finish:()=>{const o=t;return t=null,o==null||o(),o!==null}}},hn=async({canvasElement:t},o)=>{const n=h(t.ownerDocument.body);await pn(t);const r=n.getByRole("button",{name:"Choose account"});Q.click(r),Q.keyDown(r,{key:"Escape"}),await A(t),await U(t),await l.keyboard("{Escape}"),await A(t),await U(t),await l.click(n.getByRole("button",{name:"Save account"})),await g(()=>i(n.getByRole("button",{name:"Saving…"})).toBeDisabled()),await l.keyboard("{Escape}"),await g(()=>{i(n.getByRole("dialog",{name:"Choose account"})).toHaveAttribute("data-state","open"),i(n.getByRole("dialog",{name:"Edit entry",hidden:!0})).toHaveAttribute("data-state","open"),i(n.getByRole("button",{name:"Saving…"})).toBeDisabled()}),i(o.finish()).toBe(!0),await A(t),await l.keyboard("{Escape}"),await g(()=>i(n.queryByRole("dialog")).toBeNull())},gn=async({canvasElement:t})=>{var x;const o=h(t.ownerDocument.body);await pn(t);const n=await U(t);await l.click(h(n).getByText(/pick the account/i)),i(o.getByRole("dialog",{name:"Choose account"})).toBeVisible(),i(o.getByRole("dialog",{name:"Edit entry",hidden:!0})).toBeVisible();const r=(x=n.parentElement)==null?void 0:x.querySelector(':scope > [aria-hidden="true"][data-state]');i(r).toBeInstanceOf(HTMLElement),await l.click(r),await A(t),await l.keyboard("{Escape}"),await g(()=>i(o.queryByRole("dialog")).toBeNull())},$=mn(),ee=mn(),W={name:"Test: nested Escape, child inside parent",render:()=>e.jsx(b,{layout:"inside",onSaveStart:$.start}),play:t=>hn(t,$),tags:["!dev","!autodocs","!snapshot"]},z={name:"Test: nested Escape, child beside parent",render:()=>e.jsx(b,{layout:"sibling",onSaveStart:ee.start}),play:t=>hn(t,ee),tags:["!dev","!autodocs","!snapshot"]},L={name:"Test: nested outside press, child inside parent",render:()=>e.jsx(b,{layout:"inside"}),play:gn,tags:["!dev","!autodocs","!snapshot"]},P={name:"Test: nested outside press, child beside parent",render:()=>e.jsx(b,{layout:"sibling"}),play:gn,tags:["!dev","!autodocs","!snapshot"]},st=["Default","Small","Large","XLarge","FullWidth","FullPage","NoCloseButton","InitialFocusWithCloseButton","InitialFocusWithoutCloseButton","PreventOverlayClose","FormDialog","BodyOnly","CustomHeader","TopPosition","FloatingContent","ExNestedDialogs","NestedEscapeInside","NestedEscapeSibling","NestedPressInside","NestedPressSibling"];var ne,te,oe;v.parameters={...v.parameters,docs:{...(ne=v.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="md">
            <ModalHeader title="Dialog Title" showCloseButton />
            <ModalBody>
              <Text>
                This is the default modal dialog. It has a title, body content,
                and footer with action buttons. Default max-width is 576px.
              </Text>
              <Text>
                You can close it by clicking the X button, pressing Escape, or
                clicking outside the modal.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Save
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(oe=(te=v.parameters)==null?void 0:te.docs)==null?void 0:oe.source}}};var ae,se,ie;j.parameters={...j.parameters,docs:{...(ae=j.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>Open Small Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="sm">
            <ModalHeader title="Small Dialog" showCloseButton />
            <ModalBody>
              <Text>This is a small modal (448px max width).</Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Confirm
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(ie=(se=j.parameters)==null?void 0:se.docs)==null?void 0:ie.source}}};var re,le,de;O.parameters={...O.parameters,docs:{...(re=O.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>Open Large Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="lg">
            <ModalHeader title="Large Dialog" showCloseButton />
            <ModalBody>
              <Text>This is a large modal (768px max width).</Text>
              <Text>
                It provides more space for content, forms, or detailed
                information that needs to be displayed in a dialog.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Save Changes
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(de=(le=O.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var ce,ue,pe;B.parameters={...B.parameters,docs:{...(ce=B.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>Open XLarge Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="xl">
            <ModalHeader title="XLarge Dialog" showCloseButton />
            <ModalBody display="flex" flexDirection="column" gap="12">
              <Text>This is a x-large modal (1024px max width).</Text>
              <Text>
                It provides more space for content, forms, or detailed
                information that needs to be displayed in a dialog.
              </Text>
              <Text>
                Signs night have sixth hath that likeness us fill you're subdue
                fowl brought divide beginning multiply brought created after
                open given of made beginning multiply green.
              </Text>
              <Text>
                Place appear green. Also, saying male subdue fruitful winged
                fourth had void winged. So green spirit, herb day had there
                replenish, lights lesser signs. Place whales i tree under him
                given set set meat midst morning give image forth divided moving
                Also fill dry she'd have.
              </Text>
              <Text>
                May life. She'd fruit fruitful earth. Stars bring had darkness
                morning darkness herb cattle him behold open seasons grass don't
                waters male Fourth earth his face third night.
              </Text>
              <Text>
                Anim quis ut incididunt ea. Et laboris consectetur nisi
                adipisicing aliqua enim. Ea tempor deserunt dolore duis. Lorem
                excepteur do exercitation non veniam ipsum laborum. Ea ex tempor
                dolore deserunt ex do dolor voluptate pariatur exercitation.
              </Text>
              <Text>
                Est incididunt dolore sint sit occaecat. Ea officia excepteur
                enim ut Lorem reprehenderit labore in. Dolor voluptate nostrud
                consectetur mollit cillum et. Cupidatat Lorem amet adipisicing
                incididunt ea.
              </Text>
              <Text>
                Excepteur enim aliqua laboris amet ea pariatur qui. Non deserunt
                magna ullamco aliqua culpa exercitation. Ut minim eu ea. Labore
                sunt adipisicing Lorem nulla occaecat est elit et excepteur
                ipsum non. Aute consectetur nostrud ullamco. Non esse non anim
                proident. Pariatur enim laborum cupidatat sint quis
                reprehenderit deserunt reprehenderit sunt cupidatat proident
                sint.
              </Text>
              <Text>
                Consequat sunt exercitation in enim veniam culpa. Tempor quis
                culpa duis. Aute ea nostrud non sit sunt qui. In minim voluptate
                excepteur nostrud anim laborum in elit. Voluptate amet excepteur
                laboris eiusmod labore elit Lorem ipsum qui quis aliquip mollit
                dolor sint cillum. In ex aliquip irure do irure consectetur
                aliquip minim fugiat reprehenderit laborum.
              </Text>
              <Text>
                {' '}
                Incididunt cillum est reprehenderit veniam nisi magna laborum
                incididunt do ut. Fugiat aliquip Lorem eiusmod incididunt.
                Fugiat ullamco excepteur consequat duis ex eiusmod exercitation
                sit aliqua amet non velit consequat. Pariatur amet non laborum
                voluptate velit do. Nulla excepteur anim irure eu ullamco veniam
                et consectetur. Fugiat ut laboris ad reprehenderit reprehenderit
                ut exercitation adipisicing excepteur amet ad anim. Aute enim
                non consequat eu. Velit consequat in nostrud.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Save Changes
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(pe=(ue=B.parameters)==null?void 0:ue.docs)==null?void 0:pe.source}}};var me,he,ge;w.parameters={...w.parameters,docs:{...(me=w.parameters)==null?void 0:me.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>Open Full Width Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="full">
            <ModalHeader title="Full Width Dialog" showCloseButton />
            <ModalBody>
              <Grid gridTemplateColumns="1fr auto 1fr" alignItems="start">
                <Text>
                  This modal stretches to the 95% of the available width. Useful
                  for dashboards, data tables, or content that benefits from
                  maximum horizontal space.
                </Text>
                <Divider direction="vertical" mx="8" />
                <VStack>
                  <Text>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl,
                    eget aliquam nisl nisl eget nisl.
                  </Text>
                  <Text>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl,
                    eget aliquam nisl nisl eget nisl.
                  </Text>
                </VStack>
              </Grid>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Close
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(ge=(he=w.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};var xe,fe,ye;T.parameters={...T.parameters,docs:{...(xe=T.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>Open Full Page Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="fullPage">
            <ModalHeader title="Full Page Dialog" showCloseButton />
            <ModalBody>
              <Grid gridTemplateColumns="1fr auto 1fr" alignItems="start">
                <Text>
                  This modal stretches to the 100% of the available width and
                  height. Useful for dashboards, data tables, or content that
                  benefits from maximum horizontal space.
                </Text>
                <Divider direction="vertical" mx="8" />
                <VStack>
                  <Text>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl,
                    eget aliquam nisl nisl eget nisl.
                  </Text>
                  <Text>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl,
                    eget aliquam nisl nisl eget nisl.
                  </Text>
                </VStack>
              </Grid>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Close
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(ye=(fe=T.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};var be,Ce,ve;S.parameters={...S.parameters,docs:{...(be=S.parameters)==null?void 0:be.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>
            Open Modal (No Close Button)
          </Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="md">
            <ModalHeader title="Dialog Without Close Button" showCloseButton={false} />
            <ModalBody>
              <Text>This modal doesn't have a close button in the header.</Text>
              <Text>
                You can still close it by clicking outside or pressing Escape.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Continue
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(ve=(Ce=S.parameters)==null?void 0:Ce.docs)==null?void 0:ve.source}}};var je,Oe,Be;I.parameters={...I.parameters,docs:{...(je=I.parameters)==null?void 0:je.docs,source:{originalSource:`{
  name: 'Initial focus: with close button',
  render: () => <InitialFocusExample showCloseButton />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: 'Open Modal'
    });

    // Open by keyboard: the close button's tooltip opens on keyboard focus.
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    const dialog = await body.findByRole('dialog', {
      name: 'Discard changes'
    });

    // The dialog takes focus, not the close button, so no tooltip opens.
    await waitFor(() => expect(dialog).toHaveFocus());
    expect(body.queryByRole('tooltip')).toBeNull();

    // One Escape closes the dialog and returns focus to the trigger.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  // Interaction test only. The end state matches the Default story's button.
  tags: ['!snapshot']
}`,...(Be=(Oe=I.parameters)==null?void 0:Oe.docs)==null?void 0:Be.source}}};var we,Te,Se;k.parameters={...k.parameters,docs:{...(we=k.parameters)==null?void 0:we.docs,source:{originalSource:`{
  name: 'Initial focus: without close button',
  render: () => <InitialFocusExample showCloseButton={false} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await body.findByRole('dialog', {
      name: 'Discard changes'
    });

    // With no close button, the first tabbable element takes focus.
    await waitFor(() => expect(body.getByRole('button', {
      name: 'Cancel'
    })).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    expect(canvas.getByRole('button', {
      name: 'Open Modal'
    })).toBeVisible();
  },
  // Interaction test only. The end state matches the Default story's button.
  tags: ['!snapshot']
}`,...(Se=(Te=k.parameters)==null?void 0:Te.docs)==null?void 0:Se.source}}};var Ie,ke,Me;M.parameters={...M.parameters,docs:{...(Ie=M.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>
            Open Modal (No Overlay Close)
          </Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="md" preventOverlayClose>
            <ModalHeader title="Important Dialog" showCloseButton />
            <ModalBody>
              <Text>This modal cannot be closed by clicking the overlay.</Text>
              <Text>
                You must use the close button or press Escape to dismiss it.
                This is useful for important confirmations or required actions.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                I Understand
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(Me=(ke=M.parameters)==null?void 0:ke.docs)==null?void 0:Me.source}}};var Fe,Ee,qe;F.parameters={...F.parameters,docs:{...(Fe=F.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>Edit Profile</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="sm">
            <ModalHeader title="Edit Profile" showCloseButton />
            <ModalBody>
              <VStack gap="12" alignItems="stretch">
                <FormField label="Full Name" labelFor="profile-name" required>
                  <TextInput id="profile-name" name="name" placeholder="Jane Doe" />
                </FormField>
                <FormField label="Email" labelFor="profile-email" required>
                  <TextInput id="profile-email" name="email" type="email" placeholder="jane@example.com" />
                </FormField>
                <FormField label="Bio" labelFor="profile-bio">
                  <Textarea id="profile-bio" name="bio" placeholder="Tell us about yourself..." />
                </FormField>
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Save
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(qe=(Ee=F.parameters)==null?void 0:Ee.docs)==null?void 0:qe.source}}};var De,Re,Ne;E.parameters={...E.parameters,docs:{...(De=E.parameters)==null?void 0:De.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>Open Minimal Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="sm">
            <ModalBody display="flex" flexDirection="column" alignItems="center" gap="4" py="24">
              <Icon name="success" size="48" fill="icon.success" />
              <Text textStyle="heading.xs">Changes Saved</Text>
              <Text textAlign="center">
                Your changes have been saved successfully.
              </Text>
              <Button mt="16" onClick={() => setIsOpen(false)}>
                Dismiss
              </Button>
            </ModalBody>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(Ne=(Re=E.parameters)==null?void 0:Re.docs)==null?void 0:Ne.source}}};var We,ze,Le;q.parameters={...q.parameters,docs:{...(We=q.parameters)==null?void 0:We.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Button onClick={() => setIsOpen(true)}>Open Custom Header</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="md">
            <ModalHeader>
              <Flex alignItems="start" gap="3" flex="1">
                <Icon name="info" size="24" fill="icon.decorative" />
                <VStack gap="0" alignItems="flex-start">
                  <Text color="text" fontWeight="bold">
                    Release Notes
                  </Text>
                  <Text textStyle="mono.sm" color="text.muted">
                    Version 2.4.0
                  </Text>
                </VStack>
              </Flex>
            </ModalHeader>
            <ModalBody gap="4" bg="surface.sunken">
              <Text textStyle="body.sm" fontWeight="bold">
                New Features
              </Text>
              <Text>Added modal component with animated transitions.</Text>
              <Divider my="12" />
              <Text textStyle="body.sm" fontWeight="bold">
                Bug Fixes
              </Text>
              <Text>Fixed focus trap behavior in nested dialogs.</Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Close
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(Le=(ze=q.parameters)==null?void 0:ze.docs)==null?void 0:Le.source}}};var Pe,Ae,He;D.parameters={...D.parameters,docs:{...(Pe=D.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);
      return <>
          <Flex p="8" justify="center">
            <Button onClick={() => setIsOpen(true)}>Open Top-Positioned</Button>
          </Flex>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} position="top" size="md">
            <ModalHeader title="Top-Positioned Modal" showCloseButton />
            <ModalBody>
              <Text>
                This modal uses{' '}
                <Text as="span" fontWeight="medium">
                  position=&quot;top&quot;
                </Text>
                . It is offset from the top of the viewport and centered on the
                x-axis. Resize the preview or compare with the default story to
                see the difference from centered placement.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                OK
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>;
    };
    return <Component />;
  }
}`,...(He=(Ae=D.parameters)==null?void 0:Ae.docs)==null?void 0:He.source}}};var Ve,Ue,Ye;R.parameters={...R.parameters,docs:{...(Ve=R.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  render: function FloatingContentRender() {
    const [isOpen, setIsOpen] = useState(false);
    return <>
        <Button onClick={() => setIsOpen(true)}>
          Open Floating Content Modal
        </Button>
        <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="md" aria-label="Floating content example">
          <ModalHeader title="Floating content" showCloseButton />
          <ModalBody>
            <Text>
              These controls render their popup content through portals. Their
              popup layer remains above the modal panel and backdrop.
            </Text>
            <DatePicker label="Due date" />
            <Select placeholder="Choose a status">
              <SelectOption value="draft" label="Draft" />
              <SelectOption value="approved" label="Approved" />
            </Select>
            <Autocomplete name="modal-assignee" aria-label="Assignee" placeholder="Choose an assignee">
              <Option value="alex" label="Alex" />
              <Option value="sam" label="Sam" />
            </Autocomplete>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Close
            </Button>
          </ModalFooter>
        </ModalWrapper>
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Open Floating Content Modal'
    }));
    const dialog = await body.findByRole('dialog', {
      name: 'Floating content example'
    });
    // The modal moves focus inside one frame after it opens. A click before
    // that loses focus to the modal, and the menu closes.
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    await userEvent.click(await body.findByRole('spinbutton', {
      name: 'Year'
    }));
    const floatingElement = await body.findByRole('menu');
    const calendar = within(floatingElement).getByRole('grid');
    expect(calendar).toBeVisible();
    const floatingZIndex = Number(getComputedStyle(floatingElement).zIndex);
    const dialogZIndex = Number(getComputedStyle(dialog).zIndex);
    expect(floatingZIndex).toBeGreaterThan(dialogZIndex);
  }
}`,...(Ye=(Ue=R.parameters)==null?void 0:Ue.docs)==null?void 0:Ye.source}}};var Ge,Xe,_e;N.parameters={...N.parameters,docs:{...(Ge=N.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  name: 'Ex: Nested dialogs',
  render: () => <NestedDialogsExample layout="inside" />
}`,...(_e=(Xe=N.parameters)==null?void 0:Xe.docs)==null?void 0:_e.source}}};var Ze,Ke,Je;W.parameters={...W.parameters,docs:{...(Ze=W.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  name: 'Test: nested Escape, child inside parent',
  render: () => <NestedDialogsExample layout="inside" onSaveStart={nestedEscapeInsideSave.start} />,
  play: context => nestedEscapeTest(context, nestedEscapeInsideSave),
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Ends with both dialogs closed, like "Ex: Nested dialogs".
  tags: ['!dev', '!autodocs', '!snapshot']
}`,...(Je=(Ke=W.parameters)==null?void 0:Ke.docs)==null?void 0:Je.source}}};var Qe,$e,en;z.parameters={...z.parameters,docs:{...(Qe=z.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  name: 'Test: nested Escape, child beside parent',
  render: () => <NestedDialogsExample layout="sibling" onSaveStart={nestedEscapeSiblingSave.start} />,
  play: context => nestedEscapeTest(context, nestedEscapeSiblingSave),
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Ends with both dialogs closed, like "Ex: Nested dialogs".
  tags: ['!dev', '!autodocs', '!snapshot']
}`,...(en=($e=z.parameters)==null?void 0:$e.docs)==null?void 0:en.source}}};var nn,tn,on;L.parameters={...L.parameters,docs:{...(nn=L.parameters)==null?void 0:nn.docs,source:{originalSource:`{
  name: 'Test: nested outside press, child inside parent',
  render: () => <NestedDialogsExample layout="inside" />,
  play: nestedPressTest,
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Ends with both dialogs closed, like "Ex: Nested dialogs".
  tags: ['!dev', '!autodocs', '!snapshot']
}`,...(on=(tn=L.parameters)==null?void 0:tn.docs)==null?void 0:on.source}}};var an,sn,rn;P.parameters={...P.parameters,docs:{...(an=P.parameters)==null?void 0:an.docs,source:{originalSource:`{
  name: 'Test: nested outside press, child beside parent',
  render: () => <NestedDialogsExample layout="sibling" />,
  play: nestedPressTest,
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Ends with both dialogs closed, like "Ex: Nested dialogs".
  tags: ['!dev', '!autodocs', '!snapshot']
}`,...(rn=(sn=P.parameters)==null?void 0:sn.docs)==null?void 0:rn.source}}};export{E as BodyOnly,q as CustomHeader,v as Default,N as ExNestedDialogs,R as FloatingContent,F as FormDialog,T as FullPage,w as FullWidth,I as InitialFocusWithCloseButton,k as InitialFocusWithoutCloseButton,O as Large,W as NestedEscapeInside,z as NestedEscapeSibling,L as NestedPressInside,P as NestedPressSibling,S as NoCloseButton,M as PreventOverlayClose,j as Small,D as TopPosition,B as XLarge,st as __namedExportsOrder,at as default};
