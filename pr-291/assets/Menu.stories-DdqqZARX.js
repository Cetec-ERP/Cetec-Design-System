import{j as e,H as J,V as z,T as vn,F as yn,r as y,B as Z}from"./iframe-CgGlS0Jp.js";import{B as fn}from"./BreakpointIndicator-BclyatT2.js";import{B as g}from"./Button-BioHlYGC.js";import{F as j}from"./FormField-ClWZOof3.js";import{I as En}from"./IconButton-CJA9fxLz.js";import{T as E}from"./TextInput-DtlpZhMX.js";import{M as m,a as o,b as B,S as d}from"./SubMenu-B6cxiITR.js";import"./preload-helper-Be9__m2L.js";import"./mq.hook-D_etJFel.js";import"./breakpoints-DU_5_Zhy.js";import"./Tag-Klr6fy0k.js";import"./Spinner-WueXmAKy.js";import"./FieldContext-pSBB1vM4.js";import"./Label-D3I_XtME.js";import"./HighlightText-DAj5dGuF.js";import"./menu-CPGmYaSX.js";import"./useLocale-mu869s5n.js";import"./FloatingLayerContext-B4TRkG1t.js";import"./ListItemGroup-hrqwv4nt.js";import"./Divider-DGKPlDJe.js";import"./Checkbox-Cv15LgYO.js";import"./Toggle-n0z33xss.js";const{configure:Bn,expect:t,userEvent:r,waitFor:c,within:h}=__STORYBOOK_MODULE_TEST__;Bn({asyncUtilTimeout:4e3});const nt={title:"Components/Menu",component:m,args:{children:null},parameters:{layout:"centered"},tags:["autodocs"]},Mn=()=>{const[n,l]=y.useState("item-2");return e.jsxs(m,{inline:!0,closeOnSelect:!1,children:[e.jsx(o,{label:"Option One",selected:n==="item-1",onClick:()=>l("item-1")}),e.jsx(o,{label:"Option Two",selected:n==="item-2",onClick:()=>l("item-2")}),e.jsx(o,{label:"Option Three",selected:n==="item-3",onClick:()=>l("item-3")})]})},kn=()=>{const[n,l]=y.useState(["beta"]),a=i=>{l(s=>s.includes(i)?s.filter(u=>u!==i):[...s,i])};return e.jsx(m,{inline:!0,closeOnSelect:!1,children:e.jsxs(B,{label:"Wave type",children:[e.jsx(o,{variant:"checkbox",label:"Alpha",selected:n.includes("alpha"),onClick:()=>a("alpha")}),e.jsx(o,{variant:"checkbox",label:"Beta",selected:n.includes("beta"),onClick:()=>a("beta")}),e.jsx(o,{variant:"checkbox",label:"Gamma",selected:n.includes("gamma"),onClick:()=>a("gamma")})]})})},jn=()=>{const[n,l]=y.useState(!1),[a,i]=y.useState(!0);return e.jsxs(m,{inline:!0,closeOnSelect:!1,w:"264",children:[e.jsxs(B,{label:"Options",divider:!0,children:[e.jsx(o,{variant:"toggle",label:"Compact mode",selected:n,onClick:()=>l(s=>!s)}),e.jsx(o,{variant:"toggle",label:"Email alerts",selected:a,onClick:()=>i(s=>!s)})]}),e.jsx(o,{label:"Open docs",href:"https://cetecerp.com",iconAfter:"arrow-square-out",target:"_blank",rel:"noreferrer"})]})},Sn=()=>{const[n,l]=y.useState(""),[a,i]=y.useState(""),[s,u]=y.useState(""),[w,p]=y.useState("");return e.jsxs(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open menu"}),subMenuInteraction:"digin",closeOnSelect:!1,children:[e.jsx(o,{label:"Dashboard"}),e.jsx(d,{label:"Edit profile",children:e.jsxs(Z,{p:"24",display:"grid",gap:"8",minW:"248",justifyItems:"end",children:[e.jsx(j,{label:"Profile name",labelFor:"profile-name",children:e.jsx(E,{id:"profile-name",name:"profileName",value:n,onChange:b=>l(b.target.value)})}),e.jsx(j,{label:"Owner",labelFor:"profile-owner",children:e.jsx(E,{id:"profile-owner",name:"profileOwner",value:a,onChange:b=>i(b.target.value)})}),e.jsx(g,{variant:"primary",children:"Submit"})]})}),e.jsx(d,{label:"Create alert",children:e.jsxs(Z,{p:"24",display:"grid",gap:"8",minW:"248",justifyItems:"end",children:[e.jsx(j,{label:"Topic",labelFor:"alert-topic",children:e.jsx(E,{id:"alert-topic",name:"alertTopic",value:s,onChange:b=>u(b.target.value)})}),e.jsx(j,{label:"Channel",labelFor:"alert-channel",children:e.jsx(E,{id:"alert-channel",name:"alertChannel",value:w,onChange:b=>p(b.target.value)})}),e.jsx(g,{variant:"primary",children:"Submit"})]})})]})},Fn=()=>{const[n,l]=y.useState("");return e.jsxs(z,{gap:"12",alignItems:"stretch",width:"full",maxW:"sm",children:[e.jsx(E,{name:"menu-query",iconBefore:"search",placeholder:"Filter menu items",value:n,onChange:a=>l(a.target.value)}),e.jsxs(m,{inline:!0,query:n,filterMode:"contains",highlightMatches:!0,children:[e.jsx(o,{label:"Account settings",description:"Manage profile and security"}),e.jsx(o,{label:"Notifications",description:"Email, SMS and push alerts"}),e.jsx(o,{label:"Integrations",description:"Connect external tools"}),e.jsx(o,{label:"Audit history",description:"Track critical events"})]})]})},x=n=>h(n.ownerDocument.body),An=async n=>{const l=x(n);await c(()=>{const a=n.ownerDocument.activeElement;t(a).not.toBe(n.ownerDocument.body),t(l.getAllByRole("menu").some(i=>i.contains(a))).toBe(!0)},{timeout:4e3})},xn=n=>{const l=Array.from(n.ownerDocument.querySelectorAll('[data-ds-component="Menu"] [aria-hidden="true"] :is(button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"]))')).filter(a=>!a.closest("[inert]")&&!a.hasAttribute("data-floating-ui-focus-guard")&&!a.closest("[data-floating-ui-focus-guard]"));t(l).toHaveLength(0)},S={render:()=>e.jsxs(m,{inline:!0,children:[e.jsx(o,{label:"Edit",iconBefore:"pencil"}),e.jsx(o,{label:"Duplicate",iconBefore:"copy"}),e.jsx(o,{label:"Archive",iconBefore:"trash"})]}),play:async({canvasElement:n})=>{const l=h(n);await r.tab(),t(l.getByRole("menuitem",{name:/edit/i})).toHaveFocus(),await r.keyboard("{ArrowDown}"),t(l.getByRole("menuitem",{name:/duplicate/i})).toHaveFocus(),await r.keyboard("{End}"),t(l.getByRole("menuitem",{name:/archive/i})).toHaveFocus(),await r.keyboard("{Home}"),t(l.getByRole("menuitem",{name:/edit/i})).toHaveFocus()},parameters:{controls:{disable:!0}}},F={render:()=>e.jsxs(m,{inline:!0,children:[e.jsxs(B,{label:"Actions",divider:!0,children:[e.jsx(o,{label:"Rename"}),e.jsx(o,{label:"Move"})]}),e.jsx(B,{label:"Danger Zone",children:e.jsx(o,{label:"Delete",iconBefore:"trash"})})]}),parameters:{controls:{disable:!0}}},A={render:()=>e.jsx(Mn,{}),parameters:{controls:{disable:!0}}},R={render:()=>e.jsx(kn,{}),parameters:{controls:{disable:!0}}},H={render:()=>e.jsxs(J,{gap:"12",alignItems:"flex-start",children:[e.jsxs(m,{inline:!0,density:"compact",children:[e.jsx(o,{label:"Compact",description:"Small row spacing"}),e.jsx(o,{label:"Second row",iconBefore:"apps"}),e.jsx(o,{label:"Third row",iconBefore:"settings"})]}),e.jsxs(m,{inline:!0,density:"comfortable",children:[e.jsx(o,{label:"Comfortable",description:"Default row spacing"}),e.jsx(o,{label:"Second row",iconBefore:"apps"}),e.jsx(o,{label:"Third row",iconBefore:"settings"})]}),e.jsxs(m,{inline:!0,density:"spacious",children:[e.jsx(o,{label:"Spacious",description:"Large row spacing"}),e.jsx(o,{label:"Second row",iconBefore:"apps"}),e.jsx(o,{label:"Third row",iconBefore:"settings"})]})]}),parameters:{controls:{disable:!0}}},I={render:()=>e.jsxs(z,{children:[e.jsxs(m,{inline:!0,closeOnSelect:!1,density:{base:"spacious",xs:"comfortable",sm:"compact"},children:[e.jsxs(B,{label:"Actions",divider:!0,children:[e.jsx(o,{label:"Edit profile",iconBefore:"pencil"}),e.jsx(o,{label:"Notifications",iconBefore:"bell"})]}),e.jsxs(d,{label:"More actions",iconBefore:"apps",children:[e.jsx(o,{label:"Export"}),e.jsx(o,{label:"Share"}),e.jsxs(d,{label:"Advanced",children:[e.jsx(o,{label:"Audit log"}),e.jsx(o,{label:"Settings"})]})]})]}),e.jsxs(vn,{textAlign:"center",textStyle:"mono.sm",_after:{display:"inline",content:{base:'"spacious"',xs:'"comfortable"',sm:'"compact"'},color:"text.bold",fontWeight:"bold"},children:["Size:"," "]}),e.jsx(fn,{})]}),parameters:{controls:{disable:!0}}},D={render:()=>e.jsx(jn,{}),parameters:{controls:{disable:!0}}},L={render:()=>e.jsxs(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open menu"}),subMenuInteraction:"hover",children:[e.jsx(o,{label:"View profile"}),e.jsxs(d,{label:"More actions",children:[e.jsx(o,{label:"Export"}),e.jsx(o,{label:"Share"}),e.jsxs(d,{label:"Advanced",children:[e.jsx(o,{label:"Audit log"}),e.jsx(o,{label:"Settings"})]})]})]}),play:async({canvasElement:n})=>{const l=h(n),a=x(n),i=l.getByRole("button",{name:/open menu/i});await r.tab(),t(i).toHaveFocus(),await r.keyboard("{Enter}"),await c(()=>t(a.getByRole("menuitem",{name:/view profile/i})).toHaveFocus()),await r.keyboard("{ArrowDown}"),t(a.getByRole("menuitem",{name:/more actions/i})).toHaveFocus(),await r.keyboard("{ArrowRight}"),await c(()=>t(a.getByRole("menuitem",{name:/export/i})).toHaveFocus()),await r.keyboard("{ArrowLeft}"),await c(()=>t(a.getByRole("menuitem",{name:/more actions/i})).toHaveFocus()),await r.keyboard("{Escape}"),await c(()=>t(a.queryByRole("menu")).toBeNull()),t(i).toHaveFocus()},parameters:{controls:{disable:!0}}},Rn=()=>{const n=["story-topnav-menubar-sales","story-topnav-menubar-production","story-topnav-menubar-admin"],l=["sales","production","admin"],[a,i]=y.useState(null),s=p=>({open:a===p,onOpenChange:b=>{if(b){i(p);return}i(M=>M===p?null:M)}}),u=(p,b)=>{const M=l.indexOf(b),X=l.length,ee=(M+p+X*10)%X,ne=l[ee],k=n[ee];if(ne===void 0)return;if(!(a!==null)){window.requestAnimationFrame(()=>{var f;k&&((f=document.getElementById(k))==null||f.focus())});return}window.requestAnimationFrame(()=>{var f;i(ne),k&&((f=document.getElementById(k))==null||f.focus())})},w=p=>b=>{b.key!=="ArrowLeft"&&b.key!=="ArrowRight"||(b.preventDefault(),b.stopPropagation(),u(b.key==="ArrowRight"?1:-1,p))};return e.jsx(z,{alignItems:"stretch",minW:"3xl",h:"2xl",bg:"bg.neutral",p:"24",gap:"16",children:e.jsxs(Z,{role:"menubar","aria-label":"Example site sections",display:"flex",flexDirection:"row",alignItems:"center",gap:"12",borderWidth:"1",borderColor:"border",bg:"surface",px:"24",py:"16",children:[e.jsxs(m,{triggerInteraction:"click-and-hover",trigger:e.jsx(g,{id:n[0],variant:"selectedBold",onKeyDown:w("sales"),children:"Sales"}),subMenuInteraction:"hover",closeOnSelect:!1,onMenubarEdgeNavigate:p=>u(p,"sales"),...s("sales"),children:[e.jsxs(d,{label:"Quotes",children:[e.jsx(o,{label:"Open quotes"}),e.jsx(o,{label:"Draft quotes"})]}),e.jsxs(d,{label:"Orders",selected:!0,children:[e.jsx(o,{label:"Order list"}),e.jsxs(d,{label:"Used orders",selected:!0,children:[e.jsx(o,{label:"Order as used",selected:!0}),e.jsx(o,{label:"Bookings"}),e.jsx(o,{label:"Order commissions"})]})]}),e.jsxs(d,{label:"Invoices",children:[e.jsx(o,{label:"All invoices"}),e.jsx(o,{label:"Credit notes"})]})]}),e.jsxs(m,{triggerInteraction:"click-and-hover",trigger:e.jsx(g,{id:n[1],onKeyDown:w("production"),children:"Production"}),subMenuInteraction:"hover",closeOnSelect:!1,onMenubarEdgeNavigate:p=>u(p,"production"),...s("production"),children:[e.jsxs(d,{label:"Work Orders",children:[e.jsx(o,{label:"Open work orders"}),e.jsx(o,{label:"Completed"})]}),e.jsxs(d,{label:"Scheduling",children:[e.jsx(o,{label:"Production schedule"}),e.jsx(o,{href:"https://www.google.com",label:"Resource calendar",target:"_blank",rel:"noopener noreferrer"})]}),e.jsx(o,{label:"Inventory"})]}),e.jsxs(m,{triggerInteraction:"click-and-hover",trigger:e.jsx(g,{id:n[2],onKeyDown:w("admin"),children:"Admin"}),subMenuInteraction:"hover",closeOnSelect:!1,onMenubarEdgeNavigate:p=>u(p,"admin"),...s("admin"),children:[e.jsxs(d,{label:"Users",children:[e.jsx(o,{label:"All users"}),e.jsx(o,{label:"Roles & permissions"})]}),e.jsxs(d,{label:"Settings",children:[e.jsx(o,{label:"General"}),e.jsx(o,{label:"Integrations"}),e.jsx(o,{label:"Billing"})]}),e.jsx(o,{label:"Audit log",iconBefore:"list-bullets"})]})]})})},T={name:"Top nav example",render:()=>e.jsx(Rn,{}),parameters:{controls:{disable:!0}}},O={render:()=>e.jsxs(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open menu"}),subMenuInteraction:"digin",children:[e.jsx(o,{label:"Dashboard"}),e.jsxs(d,{label:"Settings",children:[e.jsx(o,{label:"Profile"}),e.jsx(o,{label:"Billing"}),e.jsxs(d,{label:"Team",children:[e.jsx(o,{label:"Members"}),e.jsx(o,{label:"Permissions"})]})]})]}),play:async({canvasElement:n})=>{const l=h(n),a=x(n),i=l.getByRole("button",{name:/open menu/i}),s=u=>a.getByRole("menuitem",{name:u});await r.tab(),t(i).toHaveFocus(),await r.keyboard("{ArrowDown}"),await An(n),await c(()=>t(s(/dashboard/i)).toHaveFocus()),await r.keyboard("{ArrowDown}"),t(s(/settings/i)).toHaveFocus(),await r.keyboard("{Enter}"),await c(()=>t(s(/profile/i)).toHaveFocus()),xn(n),await r.keyboard("{ArrowDown}"),t(s(/billing/i)).toHaveFocus(),await r.keyboard("{ArrowLeft}"),await c(()=>t(s(/settings/i)).toHaveFocus()),await r.keyboard(" "),await c(()=>t(s(/profile/i)).toHaveFocus()),await r.keyboard("{ArrowDown}{ArrowDown}{ArrowRight}"),await c(()=>t(s(/members/i)).toHaveFocus()),await r.keyboard("{Escape}"),await c(()=>t(s(/team/i)).toHaveFocus()),await r.keyboard("{Escape}"),await c(()=>t(s(/settings/i)).toHaveFocus()),await r.keyboard("{Escape}"),await c(()=>t(a.queryByRole("menu")).toBeNull()),t(i).toHaveFocus()},parameters:{controls:{disable:!0}}},v=Array.from({length:40},(n,l)=>`${l+1} - Item ${l+1}`),N={name:"Ex: Long Menu",render:()=>e.jsxs(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open long menu"}),children:[e.jsx(d,{label:"More items",children:v.map(n=>e.jsx(o,{label:`Nested ${n}`},n))}),v.map(n=>e.jsx(o,{label:n},n))]}),play:async({canvasElement:n})=>{const l=h(n),a=h(n.ownerDocument.body);await r.click(l.getByRole("button",{name:/open long menu/i}));const i=await a.findByRole("menu"),s=n.ownerDocument.documentElement.clientHeight,u=i.getBoundingClientRect();t(u.top).toBeGreaterThanOrEqual(0),t(u.bottom).toBeLessThanOrEqual(s),t(getComputedStyle(i).overflowY).toBe("auto"),t(i.scrollHeight).toBeGreaterThan(i.clientHeight)},parameters:{controls:{disable:!0}}},q={name:"Ex: Long Drill-In Menu",render:()=>e.jsxs(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open drill-in menu"}),subMenuInteraction:"digin",children:[e.jsx(d,{label:"Long list",children:v.map(n=>e.jsx(o,{label:`Nested ${n}`},n))}),e.jsxs(d,{label:"Short list",children:[e.jsx(o,{label:"First"}),e.jsx(o,{label:"Second"})]}),v.map(n=>e.jsx(o,{label:n},n))]}),play:async({canvasElement:n})=>{const l=h(n),a=h(n.ownerDocument.body);await r.click(l.getByRole("button",{name:/open drill-in menu/i}));const i=await a.findByRole("menu"),s=i.querySelector('[class*="menu__levelsViewport"]');t(getComputedStyle(s).overflowY).toBe("clip"),s.scrollTop=48,t(s.scrollTop).toBe(0),await r.click(a.getByRole("menuitem",{name:/long list/i}));const u=await a.findByRole("button",{name:/long list/i}),w=u.parentElement;await c(()=>t(w.scrollHeight).toBeGreaterThan(w.clientHeight)),w.scrollTop=w.scrollHeight,await c(()=>t(Math.abs(u.getBoundingClientRect().top-w.getBoundingClientRect().top)).toBeLessThanOrEqual(1)),await r.click(u),await r.click(await a.findByRole("menuitem",{name:/short list/i}));const b=(await a.findByRole("button",{name:/short list/i})).parentElement;await c(()=>{t(i.scrollHeight).toBeLessThanOrEqual(i.clientHeight+1),t(b.scrollHeight).toBeLessThanOrEqual(b.clientHeight+1)})},parameters:{controls:{disable:!0}}},C={name:"Ex: Long Drill-In Menu (focus return on back)",tags:["!snapshot"],render:()=>e.jsx(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open drill-in menu"}),subMenuInteraction:"digin",children:e.jsxs(d,{label:"Long list",children:[v.map(n=>e.jsx(o,{label:`Nested ${n}`},n)),e.jsxs(d,{label:"Deep submenu",children:[e.jsx(o,{label:"Deep first"}),e.jsx(o,{label:"Deep second"})]})]})}),play:async({canvasElement:n})=>{const l=x(n),a=i=>l.getByRole("menuitem",{name:i});await r.tab(),await r.keyboard("{ArrowDown}"),await c(()=>t(a(/long list/i)).toHaveFocus()),await r.keyboard("{Enter}"),await c(()=>t(a(/nested 1 - item 1$/i)).toHaveFocus()),await r.keyboard("{End}"),await c(()=>t(a(/deep submenu/i)).toHaveFocus()),await r.keyboard("{Enter}"),await c(()=>t(a(/deep first/i)).toHaveFocus()),await r.keyboard("{ArrowLeft}"),await c(()=>t(a(/deep submenu/i)).toHaveFocus()),await c(()=>{const i=l.getByRole("menu"),s=i.querySelector("[data-menu-back]"),u=a(/deep submenu/i).getBoundingClientRect();t(s).not.toBeNull(),t(u.top).toBeGreaterThanOrEqual(s.getBoundingClientRect().bottom-1),t(u.bottom).toBeLessThanOrEqual(i.getBoundingClientRect().bottom+1)})},parameters:{controls:{disable:!0}}},_={name:"Ex: Long Drill-In Menu (focus return on mouse back)",tags:["!snapshot"],render:()=>e.jsx(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open drill-in menu"}),subMenuInteraction:"digin",children:e.jsxs(d,{label:"Long list",children:[v.map(n=>e.jsx(o,{label:`Nested ${n}`},n)),e.jsx(d,{label:"Deep submenu",children:e.jsx(o,{label:"Deep first"})})]})}),play:async({canvasElement:n})=>{const l=h(n),a=x(n),i=u=>a.getByRole("menuitem",{name:u});await r.click(l.getByRole("button",{name:/open drill-in menu/i})),await r.click(await a.findByRole("menuitem",{name:/long list/i})),await c(()=>t(i(/nested 1 - item 1$/i)).toBeVisible()),i(/deep submenu/i).scrollIntoView({block:"nearest"}),await r.click(i(/deep submenu/i)),await c(()=>t(i(/deep first/i)).toBeVisible());const s=a.getByRole("menu").querySelector("[data-menu-back]");t(s).not.toBeNull(),await r.click(s),await c(()=>t(i(/deep submenu/i)).toHaveFocus()),await c(()=>{const u=a.getByRole("menu"),w=u.querySelector("[data-menu-back]"),p=i(/deep submenu/i).getBoundingClientRect();t(w).not.toBeNull(),t(p.top).toBeGreaterThanOrEqual(w.getBoundingClientRect().bottom-1),t(p.bottom).toBeLessThanOrEqual(u.getBoundingClientRect().bottom+1)})},parameters:{controls:{disable:!0}}},V={name:"Ex: Long Drill-In Menu (width after back)",render:()=>e.jsx(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open drill-in menu"}),subMenuInteraction:"digin",children:e.jsxs(d,{label:"Long list",children:[v.map(n=>e.jsx(o,{label:`Nested ${n}`},n)),e.jsx(d,{label:"Deep submenu",children:e.jsx(o,{label:"Deep first"})})]})}),play:async({canvasElement:n})=>{const l=h(n),a=x(n),i=b=>a.getByRole("menuitem",{name:b}),s=()=>n.ownerDocument.querySelector('[data-ds-component="Menu"]'),u=()=>c(()=>t(s().getAnimations({subtree:!0})).toHaveLength(0));await r.click(l.getByRole("button",{name:/open drill-in menu/i})),await r.click(await a.findByRole("menuitem",{name:/long list/i})),await c(()=>t(i(/nested 1 - item 1$/i)).toBeVisible()),await u(),i(/deep submenu/i).scrollIntoView({block:"nearest"}),await r.click(i(/deep submenu/i)),await c(()=>t(i(/deep first/i)).toBeVisible()),await u(),await r.keyboard("{ArrowLeft}"),await c(()=>t(i(/deep submenu/i)).toHaveFocus()),await u();const w=a.getAllByRole("menuitem").filter(b=>!b.closest('[aria-hidden="true"]')),p=new Set(w.map(b=>b.offsetHeight));t(p.size).toBe(1)},parameters:{controls:{disable:!0}}},P={name:"Ex: Long Drill-In Menu (keyboard repro)",parameters:{controls:{disable:!0},docs:{description:{story:'Repro for the sticky back header covering keyboard-focused items. The play function opens the menu, drills into "Long list" and scrolls it to the bottom, then leaves it open. Press Home, or ArrowUp repeatedly, and check whether the focused item scrolls underneath the pinned back header.'}}},render:()=>e.jsx(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open drill-in menu"}),subMenuInteraction:"digin",density:"spacious",children:e.jsx(d,{label:"Long list",children:v.map(n=>e.jsx(o,{label:`Nested ${n}`},n))})}),play:async({canvasElement:n})=>{const l=h(n),a=h(n.ownerDocument.body);await r.click(l.getByRole("button",{name:/open drill-in menu/i})),await r.click(await a.findByRole("menuitem",{name:/long list/i}));const s=(await a.findByRole("button",{name:/long list/i})).parentElement;await c(()=>t(s.scrollHeight).toBeGreaterThan(s.clientHeight)),s.scrollTop=s.scrollHeight}},Hn=({query:n})=>{const[l,a]=y.useState(n??"");return y.useEffect(()=>{a(n??"")},[n]),e.jsxs(z,{gap:"12",children:[e.jsxs(J,{gap:"8",children:[e.jsx(g,{onClick:()=>a("zzz"),children:"Filter: no match"}),e.jsx(g,{onClick:()=>a(""),children:"Clear filter"})]}),e.jsx(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open drill-in menu"}),subMenuInteraction:"digin",density:"spacious",query:l,filterMode:"contains",children:e.jsx(d,{label:"Long list",children:v.map(i=>e.jsx(o,{label:`Nested ${i}`},i))})})]})},G={name:"Ex: Long Drill-In Menu (filtered)",args:{query:""},argTypes:{query:{control:"text"}},parameters:{docs:{description:{story:"A filter with no matches unmounts the drill-in level and its back header. After the filter is cleared, keyboard scrolling must still reserve the header height. Use the Controls panel (`query`) to filter: clicking buttons on the canvas closes the floating menu."}}},render:n=>e.jsx(Hn,{query:n.query}),play:async({canvasElement:n})=>{const l=h(n),a=h(n.ownerDocument.body),i=()=>{const u=n.ownerDocument.querySelectorAll('[class*="menu__level"]:not([aria-hidden])'),w=u[u.length-1];return{variable:w.style.getPropertyValue("--menu-back-header-height"),padding:getComputedStyle(w).scrollPaddingTop}};await r.click(l.getByRole("button",{name:/open drill-in menu/i})),await r.click(await a.findByRole("menuitem",{name:/long list/i})),await a.findByRole("button",{name:/long list/i}),await c(()=>t(i().variable).not.toBe(""));const s=i().variable;l.getByRole("button",{name:/filter: no match/i}).click(),await a.findByText(/no results found/i),l.getByRole("button",{name:/clear filter/i}).click(),await a.findByRole("button",{name:/long list/i}),await c(()=>{t(i().variable).toBe(s),t(i().padding).toBe(s)})}},W={name:"Sub menu digin (duplicate labels, nested flyout)",render:()=>e.jsxs(m,{trigger:e.jsx(g,{iconAfter:"caret-down",children:"Open menu"}),subMenuInteraction:"digin",children:[e.jsx(d,{label:"Settings",children:e.jsx(o,{label:"First child"})}),e.jsxs(d,{label:"Settings",children:[e.jsx(o,{label:"Second child"}),e.jsx(d,{label:"Flyout",interaction:"hover",children:e.jsx(o,{label:"Flyout item"})})]})]}),play:async({canvasElement:n})=>{const l=h(n),a=x(n),i=s=>a.getByRole("menuitem",{name:s});await r.tab(),await r.keyboard("{ArrowDown}"),await c(()=>t(a.getAllByRole("menuitem",{name:/settings/i})[0]).toHaveFocus()),await r.keyboard("{ArrowDown}{Enter}"),await c(()=>t(i(/second child/i)).toHaveFocus()),t(a.queryByText("First child")).toBeNull(),await r.keyboard("{ArrowDown}{ArrowRight}"),await c(()=>t(i(/flyout item/i)).toHaveFocus()),await r.keyboard("{ArrowLeft}"),await c(()=>t(i(/^flyout$/i)).toHaveFocus()),t(a.getByRole("menuitem",{name:/second child/i})).toBeVisible(),t(l.getByRole("button",{name:/open menu/i})).toBeTruthy()},parameters:{controls:{disable:!0}}},$={render:()=>e.jsx(Sn,{}),play:async({canvasElement:n})=>{const l=h(n),a=x(n),i=l.getByRole("button",{name:/open menu/i});await r.tab(),await r.keyboard("{ArrowDown}"),await c(()=>t(a.getByRole("menuitem",{name:/dashboard/i})).toHaveFocus()),await r.keyboard("{ArrowDown}{Enter}");const s=await a.findByLabelText("Profile name");await c(()=>t(s).toHaveFocus()),await r.keyboard("abc{ArrowLeft}"),t(s).toHaveFocus(),t(s).toHaveValue("abc"),s.dispatchEvent(new CompositionEvent("compositionstart",{bubbles:!0})),await r.keyboard("{Escape}"),t(s).toBeInTheDocument(),t(s).toHaveFocus(),s.dispatchEvent(new CompositionEvent("compositionend",{bubbles:!0})),await new Promise(u=>setTimeout(u,50)),await r.keyboard("{Escape}"),await c(()=>t(a.getByRole("menuitem",{name:/edit profile/i})).toHaveFocus()),await r.keyboard("{Escape}"),await c(()=>t(a.queryByRole("menu")).toBeNull()),t(i).toHaveFocus()},parameters:{controls:{disable:!0}}},U={render:()=>e.jsx(Fn,{}),parameters:{controls:{disable:!0}}},Q={name:"Panel as sidebar",render:()=>e.jsx(yn,{minW:"3xl",h:"lg",bg:"bg.neutral",overflow:"hidden",boxShadow:"overlay",children:e.jsxs(m,{subMenuInteraction:"hover",panel:!0,maxW:"264",density:"comfortable",children:[e.jsx(o,{label:"View profile"}),e.jsxs(d,{label:"More actions",minW:"180",children:[e.jsx(o,{label:"Export"}),e.jsx(o,{label:"Share"}),e.jsxs(d,{label:"Advanced",minW:"180",children:[e.jsx(o,{label:"Audit log"}),e.jsx(o,{label:"Settings"})]})]})]})}),play:async({canvasElement:n})=>{const l=x(n),a=i=>l.getByRole("menuitem",{name:i});await r.tab(),t(a(/view profile/i)).toHaveFocus(),await r.keyboard("{ArrowDown}{ArrowRight}"),await c(()=>t(a(/export/i)).toHaveFocus()),await r.keyboard("{ArrowLeft}"),await c(()=>t(a(/more actions/i)).toHaveFocus()),await r.keyboard("{ArrowRight}"),await c(()=>t(a(/export/i)).toHaveFocus()),await r.keyboard("{Escape}"),await c(()=>t(l.queryByRole("menuitem",{name:/export/i})).toBeNull()),await c(()=>t(a(/more actions/i)).toHaveFocus()),await r.keyboard("{ArrowRight}"),await c(()=>t(a(/export/i)).toHaveFocus()),await r.keyboard("{ArrowDown}{ArrowDown}{ArrowRight}"),await c(()=>t(a(/audit log/i)).toHaveFocus()),await r.keyboard("{Escape}"),await c(()=>t(l.queryByRole("menuitem",{name:/export/i})).toBeNull()),await c(()=>t(a(/more actions/i)).toHaveFocus())},parameters:{controls:{disable:!0}}},K={name:"Panel as mobile nav",render:()=>e.jsx(yn,{minW:"3xl",h:"lg",bg:"bg.neutral",overflow:"hidden",boxShadow:"overlay",children:e.jsxs(m,{subMenuInteraction:"digin",panel:!0,maxW:"264",w:"full",density:"comfortable",children:[e.jsx(o,{label:"View profile"}),e.jsxs(d,{label:"More actions",minW:"180",children:[e.jsx(o,{label:"Export"}),e.jsx(o,{label:"Share"}),e.jsxs(d,{label:"Advanced",minW:"180",children:[e.jsx(o,{label:"Audit log"}),e.jsx(o,{label:"Settings"})]})]})]})}),play:async({canvasElement:n})=>{var i;const l=x(n),a=s=>l.getByRole("menuitem",{name:s});await r.tab(),t(a(/view profile/i)).toHaveFocus(),await r.keyboard("{ArrowDown}{Enter}"),await c(()=>t(a(/export/i)).toHaveFocus()),xn(n),(i=document.activeElement)==null||i.blur(),await r.keyboard("{Escape}"),t(a(/export/i)).toBeVisible(),a(/export/i).focus(),await r.keyboard("{ArrowDown}{ArrowDown}{Enter}"),await c(()=>t(a(/audit log/i)).toHaveFocus()),await r.keyboard("{ArrowLeft}"),await c(()=>t(a(/advanced/i)).toHaveFocus()),await r.keyboard("{ArrowLeft}"),await c(()=>t(a(/more actions/i)).toHaveFocus())},parameters:{controls:{disable:!0}}},Y={name:"Test: trigger with a disabled reason",tags:["!dev","!autodocs"],render:()=>e.jsxs(J,{gap:"12",pt:"64",children:[e.jsxs(m,{trigger:e.jsx(g,{disabledReason:"You need the Editor role.",children:"Actions"}),children:[e.jsx(o,{label:"Edit"}),e.jsx(o,{label:"Archive"})]}),e.jsx(m,{trigger:e.jsx(En,{iconName:"dots",altText:"More actions",disabledReason:"You need the Editor role."}),children:e.jsx(o,{label:"Duplicate"})})]}),play:async({canvasElement:n})=>{const l=h(n),a=h(n.ownerDocument.body);for(const i of["Actions","More actions"]){const s=l.getByRole("button",{name:i});await t(s).toHaveAttribute("aria-disabled","true"),s.focus(),await c(()=>t(s).toHaveFocus());for(const u of["{ArrowDown}","{ArrowUp}","{Enter}"," "])await r.keyboard(u),await c(()=>{t(a.queryByRole("menu")).toBeNull(),t(s).toHaveAttribute("aria-expanded","false")});await r.click(s),await c(()=>{t(a.queryByRole("menu")).toBeNull(),t(s).toHaveAttribute("aria-expanded","false")}),await r.unhover(s),s.blur(),await c(()=>t(a.queryByRole("tooltip")).toBeNull())}}},tt=["Actions","ActionsWithSections","SingleSelect","MultiSelect","Density","ConditionalBreakpoints","ToggleOptions","SubMenuHover","TopNavExample","SubMenuDigin","ExLongMenu","ExLongDiginMenu","ExLongDiginMenuFocusReturn","ExLongDiginMenuMouseBack","ExLongDiginMenuWidthAfterBack","ExLongDiginMenuKeyboard","ExLongDiginMenuFiltered","SubMenuDiginEdgeCases","SubMenuDiginForms","AutocompleteFiltering","PanelAsSidebar","PanelAsMobileNav","DisabledTrigger"];var te,ae,oe;S.parameters={...S.parameters,docs:{...(te=S.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => <Menu inline>
      <MenuItem label="Edit" iconBefore="pencil" />
      <MenuItem label="Duplicate" iconBefore="copy" />
      <MenuItem label="Archive" iconBefore="trash" />
    </Menu>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // Keyboard only: Tab enters the menu without any hover, then arrows/Home/End.
    await userEvent.tab();
    expect(canvas.getByRole('menuitem', {
      name: /edit/i
    })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(canvas.getByRole('menuitem', {
      name: /duplicate/i
    })).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(canvas.getByRole('menuitem', {
      name: /archive/i
    })).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(canvas.getByRole('menuitem', {
      name: /edit/i
    })).toHaveFocus();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(oe=(ae=S.parameters)==null?void 0:ae.docs)==null?void 0:oe.source}}};var re,ie,se;F.parameters={...F.parameters,docs:{...(re=F.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: () => <Menu inline>
      <MenuGroup label="Actions" divider>
        <MenuItem label="Rename" />
        <MenuItem label="Move" />
      </MenuGroup>
      <MenuGroup label="Danger Zone">
        <MenuItem label="Delete" iconBefore="trash" />
      </MenuGroup>
    </Menu>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(se=(ie=F.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};var le,ce,ue;A.parameters={...A.parameters,docs:{...(le=A.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: () => <SingleSelectExample />,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ue=(ce=A.parameters)==null?void 0:ce.docs)==null?void 0:ue.source}}};var de,me,be;R.parameters={...R.parameters,docs:{...(de=R.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: () => <MultiSelectExample />,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(be=(me=R.parameters)==null?void 0:me.docs)==null?void 0:be.source}}};var pe,we,ge;H.parameters={...H.parameters,docs:{...(pe=H.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: () => <HStack gap="12" alignItems="flex-start">
      <Menu inline density="compact">
        <MenuItem label="Compact" description="Small row spacing" />
        <MenuItem label="Second row" iconBefore="apps" />
        <MenuItem label="Third row" iconBefore="settings" />
      </Menu>
      <Menu inline density="comfortable">
        <MenuItem label="Comfortable" description="Default row spacing" />
        <MenuItem label="Second row" iconBefore="apps" />
        <MenuItem label="Third row" iconBefore="settings" />
      </Menu>
      <Menu inline density="spacious">
        <MenuItem label="Spacious" description="Large row spacing" />
        <MenuItem label="Second row" iconBefore="apps" />
        <MenuItem label="Third row" iconBefore="settings" />
      </Menu>
    </HStack>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ge=(we=H.parameters)==null?void 0:we.docs)==null?void 0:ge.source}}};var he,ye,xe;I.parameters={...I.parameters,docs:{...(he=I.parameters)==null?void 0:he.docs,source:{originalSource:`{
  render: () => <VStack>
      <Menu inline closeOnSelect={false} density={{
      base: 'spacious',
      xs: 'comfortable',
      sm: 'compact'
    }}>
        <MenuGroup label="Actions" divider>
          <MenuItem label="Edit profile" iconBefore="pencil" />
          <MenuItem label="Notifications" iconBefore="bell" />
        </MenuGroup>
        <SubMenu label="More actions" iconBefore="apps">
          <MenuItem label="Export" />
          <MenuItem label="Share" />
          <SubMenu label="Advanced">
            <MenuItem label="Audit log" />
            <MenuItem label="Settings" />
          </SubMenu>
        </SubMenu>
      </Menu>
      <Text textAlign="center" textStyle="mono.sm" _after={{
      display: 'inline',
      content: {
        base: '"spacious"',
        xs: '"comfortable"',
        sm: '"compact"'
      },
      color: 'text.bold',
      fontWeight: 'bold'
    }}>
        Size:{' '}
      </Text>
      <BreakpointIndicator />
    </VStack>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(xe=(ye=I.parameters)==null?void 0:ye.docs)==null?void 0:xe.source}}};var ve,fe,Ee;D.parameters={...D.parameters,docs:{...(ve=D.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  render: () => <ToggleOptionsExample />,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Ee=(fe=D.parameters)==null?void 0:fe.docs)==null?void 0:Ee.source}}};var Be,Me,ke;L.parameters={...L.parameters,docs:{...(Be=L.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  render: () => <Menu trigger={<Button iconAfter="caret-down">Open menu</Button>} subMenuInteraction="hover">
      <MenuItem label="View profile" />
      <SubMenu label="More actions">
        <MenuItem label="Export" />
        <MenuItem label="Share" />
        <SubMenu label="Advanced">
          <MenuItem label="Audit log" />
          <MenuItem label="Settings" />
        </SubMenu>
      </SubMenu>
    </Menu>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = getDocumentQueries(canvasElement);
    const trigger = canvas.getByRole('button', {
      name: /open menu/i
    });
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: /view profile/i
    })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    expect(body.getByRole('menuitem', {
      name: /more actions/i
    })).toHaveFocus();

    // ArrowRight opens the flyout and focuses its first row; ArrowLeft returns.
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: /export/i
    })).toHaveFocus());
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: /more actions/i
    })).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    expect(trigger).toHaveFocus();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ke=(Me=L.parameters)==null?void 0:Me.docs)==null?void 0:ke.source}}};var je,Se,Fe;T.parameters={...T.parameters,docs:{...(je=T.parameters)==null?void 0:je.docs,source:{originalSource:`{
  name: 'Top nav example',
  render: () => <TopNavExampleWrapper />,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Fe=(Se=T.parameters)==null?void 0:Se.docs)==null?void 0:Fe.source}}};var Ae,Re,He;O.parameters={...O.parameters,docs:{...(Ae=O.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  render: () => <Menu trigger={<Button iconAfter="caret-down">Open menu</Button>} subMenuInteraction="digin">
      <MenuItem label="Dashboard" />
      <SubMenu label="Settings">
        <MenuItem label="Profile" />
        <MenuItem label="Billing" />
        <SubMenu label="Team">
          <MenuItem label="Members" />
          <MenuItem label="Permissions" />
        </SubMenu>
      </SubMenu>
    </Menu>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = getDocumentQueries(canvasElement);
    const trigger = canvas.getByRole('button', {
      name: /open menu/i
    });
    const item = (name: RegExp) => body.getByRole('menuitem', {
      name
    });

    // Keyboard only: open from the trigger and land inside the menu.
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expectFocusInsideMenu(canvasElement);
    await waitFor(() => expect(item(/dashboard/i)).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    expect(item(/settings/i)).toHaveFocus();

    // Drill in: focus moves to the first row of the new level and stays usable.
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(item(/profile/i)).toHaveFocus());
    expectNoFocusableInAriaHidden(canvasElement);
    await userEvent.keyboard('{ArrowDown}');
    expect(item(/billing/i)).toHaveFocus();

    // Left goes back and restores focus to the row that opened the level.
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(item(/settings/i)).toHaveFocus());

    // Space drills in again; a second level pushes the same way.
    await userEvent.keyboard(' ');
    await waitFor(() => expect(item(/profile/i)).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowRight}');
    await waitFor(() => expect(item(/members/i)).toHaveFocus());

    // Escape steps back one level at a time, then closes and returns to the trigger.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(item(/team/i)).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(item(/settings/i)).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    expect(trigger).toHaveFocus();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(He=(Re=O.parameters)==null?void 0:Re.docs)==null?void 0:He.source}}};var Ie,De,Le;N.parameters={...N.parameters,docs:{...(Ie=N.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  name: 'Ex: Long Menu',
  render: () => <Menu trigger={<Button iconAfter="caret-down">Open long menu</Button>}>
      <SubMenu label="More items">
        {LONG_MENU_LABELS.map(label => <MenuItem key={label} label={\`Nested \${label}\`} />)}
      </SubMenu>
      {LONG_MENU_LABELS.map(label => <MenuItem key={label} label={label} />)}
    </Menu>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const screen = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: /open long menu/i
    }));
    const menuElement = await screen.findByRole('menu');

    // The menu is capped to the space beside the trigger and scrolls,
    // rather than running past the viewport edge.
    const viewportHeight = canvasElement.ownerDocument.documentElement.clientHeight;
    const rect = menuElement.getBoundingClientRect();
    expect(rect.top).toBeGreaterThanOrEqual(0);
    expect(rect.bottom).toBeLessThanOrEqual(viewportHeight);
    expect(getComputedStyle(menuElement).overflowY).toBe('auto');
    expect(menuElement.scrollHeight).toBeGreaterThan(menuElement.clientHeight);
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Le=(De=N.parameters)==null?void 0:De.docs)==null?void 0:Le.source}}};var Te,Oe,Ne;q.parameters={...q.parameters,docs:{...(Te=q.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  name: 'Ex: Long Drill-In Menu',
  render: () => <Menu trigger={<Button iconAfter="caret-down">Open drill-in menu</Button>} subMenuInteraction="digin">
      <SubMenu label="Long list">
        {LONG_MENU_LABELS.map(label => <MenuItem key={label} label={\`Nested \${label}\`} />)}
      </SubMenu>
      <SubMenu label="Short list">
        <MenuItem label="First" />
        <MenuItem label="Second" />
      </SubMenu>
      {LONG_MENU_LABELS.map(label => <MenuItem key={label} label={label} />)}
    </Menu>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const screen = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: /open drill-in menu/i
    }));
    const menuElement = await screen.findByRole('menu');

    // The viewport clips the size probe; it must not be a scrollable ancestor
    // that keyboard \`scrollIntoView()\` can move out from under the header.
    const levelsViewport = menuElement.querySelector<HTMLElement>('[class*="menu__levelsViewport"]') as HTMLElement;
    expect(getComputedStyle(levelsViewport).overflowY).toBe('clip');
    levelsViewport.scrollTop = 48;
    expect(levelsViewport.scrollTop).toBe(0);

    // In a long level, the back header stays pinned while the level scrolls.
    await userEvent.click(screen.getByRole('menuitem', {
      name: /long list/i
    }));
    const longBack = await screen.findByRole('button', {
      name: /long list/i
    });
    const longLevel = longBack.parentElement as HTMLElement;
    await waitFor(() => expect(longLevel.scrollHeight).toBeGreaterThan(longLevel.clientHeight));
    longLevel.scrollTop = longLevel.scrollHeight;
    await waitFor(() => expect(Math.abs(longBack.getBoundingClientRect().top - longLevel.getBoundingClientRect().top)).toBeLessThanOrEqual(1));

    // A short level after a long one has no blank space to scroll into.
    await userEvent.click(longBack);
    await userEvent.click(await screen.findByRole('menuitem', {
      name: /short list/i
    }));
    const shortBack = await screen.findByRole('button', {
      name: /short list/i
    });
    const shortLevel = shortBack.parentElement as HTMLElement;
    await waitFor(() => {
      expect(menuElement.scrollHeight).toBeLessThanOrEqual(menuElement.clientHeight + 1);
      expect(shortLevel.scrollHeight).toBeLessThanOrEqual(shortLevel.clientHeight + 1);
    });
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Ne=(Oe=q.parameters)==null?void 0:Oe.docs)==null?void 0:Ne.source}}};var qe,Ce,_e;C.parameters={...C.parameters,docs:{...(qe=C.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  name: 'Ex: Long Drill-In Menu (focus return on back)',
  // Menu width varies between runs after drill-in back navigation. Excluded
  // from visual snapshots until that is understood; behavior is still tested.
  tags: ['!snapshot'],
  render: () => <Menu trigger={<Button iconAfter="caret-down">Open drill-in menu</Button>} subMenuInteraction="digin">
      <SubMenu label="Long list">
        {LONG_MENU_LABELS.map(label => <MenuItem key={label} label={\`Nested \${label}\`} />)}
        <SubMenu label="Deep submenu">
          <MenuItem label="Deep first" />
          <MenuItem label="Deep second" />
        </SubMenu>
      </SubMenu>
    </Menu>,
  play: async ({
    canvasElement
  }) => {
    const body = getDocumentQueries(canvasElement);
    const item = (name: RegExp) => body.getByRole('menuitem', {
      name
    });
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(item(/long list/i)).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(item(/nested 1 - item 1$/i)).toHaveFocus());

    // Jump to the last row (a submenu below the fold) and drill into it.
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(item(/deep submenu/i)).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(item(/deep first/i)).toHaveFocus());

    // Going back remounts the long level at scrollTop 0. Focus must return to
    // the opening row and that row must end up in view, not left below the
    // fold or underneath the sticky back header.
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(item(/deep submenu/i)).toHaveFocus());
    await waitFor(() => {
      const menu = body.getByRole('menu');
      const header = menu.querySelector<HTMLElement>('[data-menu-back]');
      const rowRect = item(/deep submenu/i).getBoundingClientRect();
      expect(header).not.toBeNull();
      expect(rowRect.top).toBeGreaterThanOrEqual((header as HTMLElement).getBoundingClientRect().bottom - 1);
      expect(rowRect.bottom).toBeLessThanOrEqual(menu.getBoundingClientRect().bottom + 1);
    });
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(_e=(Ce=C.parameters)==null?void 0:Ce.docs)==null?void 0:_e.source}}};var Ve,Pe,Ge;_.parameters={..._.parameters,docs:{...(Ve=_.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  name: 'Ex: Long Drill-In Menu (focus return on mouse back)',
  // Menu width varies between runs after drill-in back navigation. Excluded
  // from visual snapshots until that is understood; behavior is still tested.
  tags: ['!snapshot'],
  render: () => <Menu trigger={<Button iconAfter="caret-down">Open drill-in menu</Button>} subMenuInteraction="digin">
      <SubMenu label="Long list">
        {LONG_MENU_LABELS.map(label => <MenuItem key={label} label={\`Nested \${label}\`} />)}
        <SubMenu label="Deep submenu">
          <MenuItem label="Deep first" />
        </SubMenu>
      </SubMenu>
    </Menu>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = getDocumentQueries(canvasElement);
    const item = (name: RegExp) => body.getByRole('menuitem', {
      name
    });
    await userEvent.click(canvas.getByRole('button', {
      name: /open drill-in menu/i
    }));
    await userEvent.click(await body.findByRole('menuitem', {
      name: /long list/i
    }));
    await waitFor(() => expect(item(/nested 1 - item 1$/i)).toBeVisible());

    // Open the submenu from a row below the fold, then use the Back header
    // with the mouse. The remounted level starts at scrollTop 0.
    item(/deep submenu/i).scrollIntoView({
      block: 'nearest'
    });
    await userEvent.click(item(/deep submenu/i));
    await waitFor(() => expect(item(/deep first/i)).toBeVisible());
    const back = body.getByRole('menu').querySelector<HTMLElement>('[data-menu-back]');
    expect(back).not.toBeNull();
    await userEvent.click(back as HTMLElement);
    await waitFor(() => expect(item(/deep submenu/i)).toHaveFocus());
    await waitFor(() => {
      const menu = body.getByRole('menu');
      const header = menu.querySelector<HTMLElement>('[data-menu-back]');
      const rowRect = item(/deep submenu/i).getBoundingClientRect();
      expect(header).not.toBeNull();
      expect(rowRect.top).toBeGreaterThanOrEqual((header as HTMLElement).getBoundingClientRect().bottom - 1);
      expect(rowRect.bottom).toBeLessThanOrEqual(menu.getBoundingClientRect().bottom + 1);
    });
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Ge=(Pe=_.parameters)==null?void 0:Pe.docs)==null?void 0:Ge.source}}};var We,$e,Ue;V.parameters={...V.parameters,docs:{...(We=V.parameters)==null?void 0:We.docs,source:{originalSource:`{
  name: 'Ex: Long Drill-In Menu (width after back)',
  render: () => <Menu trigger={<Button iconAfter="caret-down">Open drill-in menu</Button>} subMenuInteraction="digin">
      <SubMenu label="Long list">
        {LONG_MENU_LABELS.map(label => <MenuItem key={label} label={\`Nested \${label}\`} />)}
        <SubMenu label="Deep submenu">
          <MenuItem label="Deep first" />
        </SubMenu>
      </SubMenu>
    </Menu>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = getDocumentQueries(canvasElement);
    const item = (name: RegExp) => body.getByRole('menuitem', {
      name
    });
    const menu = () => canvasElement.ownerDocument.querySelector<HTMLElement>('[data-ds-component="Menu"]') as HTMLElement;
    // Let the width transition finish, as it does at human speed.
    const settled = () => waitFor(() => expect(menu().getAnimations({
      subtree: true
    })).toHaveLength(0));
    await userEvent.click(canvas.getByRole('button', {
      name: /open drill-in menu/i
    }));
    await userEvent.click(await body.findByRole('menuitem', {
      name: /long list/i
    }));
    await waitFor(() => expect(item(/nested 1 - item 1$/i)).toBeVisible());
    await settled();

    // Drill into the narrow level and let the menu shrink to it.
    item(/deep submenu/i).scrollIntoView({
      block: 'nearest'
    });
    await userEvent.click(item(/deep submenu/i));
    await waitFor(() => expect(item(/deep first/i)).toBeVisible());
    await settled();

    // Back to the long level: the menu must grow back, so no row wraps.
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(item(/deep submenu/i)).toHaveFocus());
    await settled();
    const rows = body.getAllByRole('menuitem').filter(row => !row.closest('[aria-hidden="true"]'));
    const heights = new Set(rows.map(row => row.offsetHeight));
    expect(heights.size).toBe(1);
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Ue=($e=V.parameters)==null?void 0:$e.docs)==null?void 0:Ue.source}}};var Qe,Ke,Ye;P.parameters={...P.parameters,docs:{...(Qe=P.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  name: 'Ex: Long Drill-In Menu (keyboard repro)',
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'Repro for the sticky back header covering keyboard-focused items. ' + 'The play function opens the menu, drills into "Long list" and ' + 'scrolls it to the bottom, then leaves it open. Press Home, or ' + 'ArrowUp repeatedly, and check whether the focused item scrolls ' + 'underneath the pinned back header.'
      }
    }
  },
  render: () => <Menu trigger={<Button iconAfter="caret-down">Open drill-in menu</Button>} subMenuInteraction="digin" density="spacious">
      <SubMenu label="Long list">
        {LONG_MENU_LABELS.map(label => <MenuItem key={label} label={\`Nested \${label}\`} />)}
      </SubMenu>
    </Menu>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const screen = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: /open drill-in menu/i
    }));
    await userEvent.click(await screen.findByRole('menuitem', {
      name: /long list/i
    }));
    const back = await screen.findByRole('button', {
      name: /long list/i
    });
    const level = back.parentElement as HTMLElement;
    await waitFor(() => expect(level.scrollHeight).toBeGreaterThan(level.clientHeight));
    level.scrollTop = level.scrollHeight;
  }
}`,...(Ye=(Ke=P.parameters)==null?void 0:Ke.docs)==null?void 0:Ye.source}}};var ze,Ze,Je;G.parameters={...G.parameters,docs:{...(ze=G.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  name: 'Ex: Long Drill-In Menu (filtered)',
  args: {
    query: ''
  },
  argTypes: {
    query: {
      control: 'text'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'A filter with no matches unmounts the drill-in level and its back ' + 'header. After the filter is cleared, keyboard scrolling must still ' + 'reserve the header height. Use the Controls panel (\`query\`) to ' + 'filter: clicking buttons on the canvas closes the floating menu.'
      }
    }
  },
  render: (args: {
    query?: string;
  }) => <DiginFilterExample query={args.query} />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const screen = within(canvasElement.ownerDocument.body);
    const levelPadding = () => {
      const levels = canvasElement.ownerDocument.querySelectorAll<HTMLElement>('[class*="menu__level"]:not([aria-hidden])');
      const level = levels[levels.length - 1] as HTMLElement;
      return {
        variable: level.style.getPropertyValue('--menu-back-header-height'),
        padding: getComputedStyle(level).scrollPaddingTop
      };
    };
    await userEvent.click(canvas.getByRole('button', {
      name: /open drill-in menu/i
    }));
    await userEvent.click(await screen.findByRole('menuitem', {
      name: /long list/i
    }));
    await screen.findByRole('button', {
      name: /long list/i
    });
    await waitFor(() => expect(levelPadding().variable).not.toBe(''));
    const measured = levelPadding().variable;

    // Programmatic clicks avoid the outside-press that would close the menu.
    canvas.getByRole('button', {
      name: /filter: no match/i
    }).click();
    await screen.findByText(/no results found/i);
    canvas.getByRole('button', {
      name: /clear filter/i
    }).click();
    await screen.findByRole('button', {
      name: /long list/i
    });
    await waitFor(() => {
      expect(levelPadding().variable).toBe(measured);
      expect(levelPadding().padding).toBe(measured);
    });
  }
}`,...(Je=(Ze=G.parameters)==null?void 0:Ze.docs)==null?void 0:Je.source}}};var Xe,en,nn;W.parameters={...W.parameters,docs:{...(Xe=W.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  name: 'Sub menu digin (duplicate labels, nested flyout)',
  render: () => <Menu trigger={<Button iconAfter="caret-down">Open menu</Button>} subMenuInteraction="digin">
      <SubMenu label="Settings">
        <MenuItem label="First child" />
      </SubMenu>
      <SubMenu label="Settings">
        <MenuItem label="Second child" />
        <SubMenu label="Flyout" interaction="hover">
          <MenuItem label="Flyout item" />
        </SubMenu>
      </SubMenu>
    </Menu>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = getDocumentQueries(canvasElement);
    const item = (name: RegExp) => body.getByRole('menuitem', {
      name
    });
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(body.getAllByRole('menuitem', {
      name: /settings/i
    })[0]).toHaveFocus());

    // The second of two same-labelled submenus shows its own children.
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await waitFor(() => expect(item(/second child/i)).toHaveFocus());
    expect(body.queryByText('First child')).toBeNull();

    // ArrowLeft in a nested flyout closes the flyout, not the drilled level.
    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    await waitFor(() => expect(item(/flyout item/i)).toHaveFocus());
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(item(/^flyout$/i)).toHaveFocus());
    expect(body.getByRole('menuitem', {
      name: /second child/i
    })).toBeVisible();
    expect(canvas.getByRole('button', {
      name: /open menu/i
    })).toBeTruthy();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(nn=(en=W.parameters)==null?void 0:en.docs)==null?void 0:nn.source}}};var tn,an,on;$.parameters={...$.parameters,docs:{...(tn=$.parameters)==null?void 0:tn.docs,source:{originalSource:`{
  render: () => <SubMenuDiginFormsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = getDocumentQueries(canvasElement);
    const trigger = canvas.getByRole('button', {
      name: /open menu/i
    });
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: /dashboard/i
    })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{Enter}');

    // A level without menu rows still receives focus (first control).
    const nameInput = await body.findByLabelText('Profile name');
    await waitFor(() => expect(nameInput).toHaveFocus());

    // Left/Right edit text instead of navigating; Escape goes back.
    await userEvent.keyboard('abc{ArrowLeft}');
    expect(nameInput).toHaveFocus();
    expect(nameInput).toHaveValue('abc');

    // Escape that cancels an IME candidate must not pop the level.
    nameInput.dispatchEvent(new CompositionEvent('compositionstart', {
      bubbles: true
    }));
    await userEvent.keyboard('{Escape}');
    expect(nameInput).toBeInTheDocument();
    expect(nameInput).toHaveFocus();
    nameInput.dispatchEvent(new CompositionEvent('compositionend', {
      bubbles: true
    }));
    await new Promise(resolve => setTimeout(resolve, 50));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: /edit profile/i
    })).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).toBeNull());
    expect(trigger).toHaveFocus();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(on=(an=$.parameters)==null?void 0:an.docs)==null?void 0:on.source}}};var rn,sn,ln;U.parameters={...U.parameters,docs:{...(rn=U.parameters)==null?void 0:rn.docs,source:{originalSource:`{
  render: () => <AutocompleteFilteringExample />,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ln=(sn=U.parameters)==null?void 0:sn.docs)==null?void 0:ln.source}}};var cn,un,dn;Q.parameters={...Q.parameters,docs:{...(cn=Q.parameters)==null?void 0:cn.docs,source:{originalSource:`{
  name: 'Panel as sidebar',
  render: () => <Flex minW="3xl" h="lg" bg="bg.neutral" overflow="hidden" boxShadow="overlay">
      <Menu subMenuInteraction="hover" panel={true} maxW="264" density="comfortable">
        <MenuItem label="View profile" />
        <SubMenu label="More actions" minW="180">
          <MenuItem label="Export" />
          <MenuItem label="Share" />
          <SubMenu label="Advanced" minW="180">
            <MenuItem label="Audit log" />
            <MenuItem label="Settings" />
          </SubMenu>
        </SubMenu>
      </Menu>
    </Flex>,
  play: async ({
    canvasElement
  }) => {
    const body = getDocumentQueries(canvasElement);
    const item = (name: RegExp) => body.getByRole('menuitem', {
      name
    });
    await userEvent.tab();
    expect(item(/view profile/i)).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    await waitFor(() => expect(item(/export/i)).toHaveFocus());
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(item(/more actions/i)).toHaveFocus());

    // A panel has no popup to return focus to, so Escape in a flyout
    // returns focus to the flyout's trigger, as Arrow Left does.
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(item(/export/i)).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menuitem', {
      name: /export/i
    })).toBeNull());
    await waitFor(() => expect(item(/more actions/i)).toHaveFocus());

    // From a nested flyout, Escape closes every level and lands on the
    // trigger that is still in the panel.
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(item(/export/i)).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowRight}');
    await waitFor(() => expect(item(/audit log/i)).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menuitem', {
      name: /export/i
    })).toBeNull());
    await waitFor(() => expect(item(/more actions/i)).toHaveFocus());
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(dn=(un=Q.parameters)==null?void 0:un.docs)==null?void 0:dn.source}}};var mn,bn,pn;K.parameters={...K.parameters,docs:{...(mn=K.parameters)==null?void 0:mn.docs,source:{originalSource:`{
  name: 'Panel as mobile nav',
  render: () => <Flex minW="3xl" h="lg" bg="bg.neutral" overflow="hidden" boxShadow="overlay">
      <Menu subMenuInteraction="digin" panel={true} maxW="264" w="full" density="comfortable">
        <MenuItem label="View profile" />
        <SubMenu label="More actions" minW="180">
          <MenuItem label="Export" />
          <MenuItem label="Share" />
          <SubMenu label="Advanced" minW="180">
            <MenuItem label="Audit log" />
            <MenuItem label="Settings" />
          </SubMenu>
        </SubMenu>
      </Menu>
    </Flex>,
  play: async ({
    canvasElement
  }) => {
    const body = getDocumentQueries(canvasElement);
    const item = (name: RegExp) => body.getByRole('menuitem', {
      name
    });
    await userEvent.tab();
    expect(item(/view profile/i)).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await waitFor(() => expect(item(/export/i)).toHaveFocus());
    expectNoFocusableInAriaHidden(canvasElement);

    // Inline menus stay mounted: Escape with focus elsewhere must not pop.
    (document.activeElement as HTMLElement | null)?.blur();
    await userEvent.keyboard('{Escape}');
    expect(item(/export/i)).toBeVisible();
    item(/export/i).focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await waitFor(() => expect(item(/audit log/i)).toHaveFocus());
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(item(/advanced/i)).toHaveFocus());
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(item(/more actions/i)).toHaveFocus());
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(pn=(bn=K.parameters)==null?void 0:bn.docs)==null?void 0:pn.source}}};var wn,gn,hn;Y.parameters={...Y.parameters,docs:{...(wn=Y.parameters)==null?void 0:wn.docs,source:{originalSource:`{
  name: 'Test: trigger with a disabled reason',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  render: () =>
  // Room above for the reason tooltips.
  <HStack gap="12" pt="64">
      <Menu trigger={<Button disabledReason="You need the Editor role.">Actions</Button>}>
        <MenuItem label="Edit" />
        <MenuItem label="Archive" />
      </Menu>
      <Menu trigger={<IconButton iconName="dots" altText="More actions" disabledReason="You need the Editor role." />}>
        <MenuItem label="Duplicate" />
      </Menu>
    </HStack>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    // A trigger with \`aria-disabled\` stays focusable to show its reason, but
    // no key or click opens its menu.
    for (const name of ['Actions', 'More actions']) {
      const trigger = canvas.getByRole('button', {
        name
      });
      await expect(trigger).toHaveAttribute('aria-disabled', 'true');
      trigger.focus();
      await waitFor(() => expect(trigger).toHaveFocus());
      for (const key of ['{ArrowDown}', '{ArrowUp}', '{Enter}', ' ']) {
        await userEvent.keyboard(key);
        await waitFor(() => {
          expect(body.queryByRole('menu')).toBeNull();
          expect(trigger).toHaveAttribute('aria-expanded', 'false');
        });
      }
      await userEvent.click(trigger);
      await waitFor(() => {
        expect(body.queryByRole('menu')).toBeNull();
        expect(trigger).toHaveAttribute('aria-expanded', 'false');
      });
      // Close the reason tooltip, so the snapshot does not depend on it.
      await userEvent.unhover(trigger);
      trigger.blur();
      await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull());
    }
  }
}`,...(hn=(gn=Y.parameters)==null?void 0:gn.docs)==null?void 0:hn.source}}};export{S as Actions,F as ActionsWithSections,U as AutocompleteFiltering,I as ConditionalBreakpoints,H as Density,Y as DisabledTrigger,q as ExLongDiginMenu,G as ExLongDiginMenuFiltered,C as ExLongDiginMenuFocusReturn,P as ExLongDiginMenuKeyboard,_ as ExLongDiginMenuMouseBack,V as ExLongDiginMenuWidthAfterBack,N as ExLongMenu,R as MultiSelect,K as PanelAsMobileNav,Q as PanelAsSidebar,A as SingleSelect,O as SubMenuDigin,W as SubMenuDiginEdgeCases,$ as SubMenuDiginForms,L as SubMenuHover,D as ToggleOptions,T as TopNavExample,tt as __namedExportsOrder,nt as default};
