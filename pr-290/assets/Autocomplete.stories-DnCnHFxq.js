import{j as n,r as h,B as p}from"./iframe-CMrByz2x.js";import{B as Q}from"./Button-D-cmPqh9.js";import{F as At}from"./FormField-Bq9IKLo5.js";import{A as i,O as _}from"./Option-D1CrQVMn.js";import"./preload-helper-C-B2ozUe.js";import"./Spinner-BO0C9WbJ.js";import"./FieldContext-CikH9QJc.js";import"./Label-CruMSj5x.js";import"./useLocale-BLL-gfy2.js";import"./dsPart-nnoJM9m6.js";import"./ListItem-D3aoYc0T.js";import"./HighlightText-CnjIncwq.js";import"./Checkbox-CuxdOa2c.js";import"./Divider-CwtBPezZ.js";import"./Toggle-oKKdrI3T.js";import"./Chip-C9JQ6kr6.js";import"./FloatingLayerContext-CU6dW4SZ.js";const{expect:a,userEvent:o,waitFor:y,within:m}=__STORYBOOK_MODULE_TEST__,Vt=[{value:"react",label:"React",description:"UI library"},{value:"typescript",label:"TypeScript",description:"Type safety"},{value:"storybook",label:"Storybook",description:"Component workshop"},{value:"panda",label:"Panda CSS",description:"Design system styles"},{value:"floating-ui",label:"Floating UI",description:"Popup engine"},{value:"vite",label:"Vite",description:"Build tooling"}],w=[...Vt,{value:"vitest",label:"Vitest",description:"Unit testing"},{value:"playwright",label:"Playwright",description:"Browser testing"},{value:"eslint",label:"ESLint",description:"Code analysis"},{value:"prettier",label:"Prettier",description:"Code formatting"},{value:"react-router",label:"React Router",description:"Routing"},{value:"tanstack-query",label:"TanStack Query",description:"Data"}],u=(r=Vt)=>r.map(e=>n.jsx(_,{value:e.value,label:e.label,description:e.description},e.value)),b=(r,e)=>(t,s)=>{r(t),e(s==="create-option")},Kt={title:"Components/Autocomplete",component:i,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Use Autocomplete when people benefit from filtering a set of options as they type. Matching uses case-insensitive substrings within each option label or description. Focusing the field opens its suggestions and activates the first available option. Use Select for a short fixed list and TextInput for unrestricted text."}}},args:{"aria-label":"Technology",placeholder:"Choose a technology…"},argTypes:{multiple:{control:"boolean"},limitTags:{control:"number"},allowCustomValue:{control:"boolean"},isCustomValue:{control:"boolean"},disabled:{control:"boolean"},error:{control:"boolean"},invalid:{control:"boolean"},valid:{control:"boolean"}}},v={render:function(e){const[t,s]=h.useState(null);return n.jsx(p,{w:"xs",children:n.jsx(i,{...e,multiple:!1,value:t,defaultValue:void 0,onValueChange:s,onChange:void 0,name:"technology",children:u()})})}},x={render:()=>n.jsx(p,{w:"xs",children:n.jsx(i,{name:"technology-filter","aria-label":"Filter technologies",children:u()})}),play:async({canvasElement:r})=>{const e=m(r),t=m(document.body),s=e.getByRole("combobox");await o.type(s,"typ"),await a(t.getByRole("option",{name:/typescript type safety/i})).toBeInTheDocument(),await a(t.queryByRole("option",{name:/storybook/i})).not.toBeInTheDocument(),await o.clear(s),await o.type(s,"workshop");const l=await t.findByRole("option",{name:/storybook component\s*workshop/i});await a(m(l).getByText("workshop",{selector:"mark"})).toBeInTheDocument()},parameters:{controls:{disable:!0}}},B={render:r=>n.jsx(p,{w:"xs",children:n.jsx(i,{...r,multiple:!1,value:void 0,defaultValue:"react",onValueChange:void 0,onChange:void 0,name:"technology",children:u()})}),play:async({canvasElement:r})=>{const e=m(r),t=e.getByRole("combobox",{name:"Technology"});await a(t).toHaveValue(""),await a(e.getByRole("button",{name:"Remove React"})).toBeInTheDocument(),await o.click(t),await o.keyboard("P"),await a(t).toHaveValue("P"),await a(e.queryByRole("button",{name:"Remove React"})).not.toBeInTheDocument()}},R={render:function(){const[e,t]=h.useState(["react","typescript","storybook"]);return n.jsx(p,{w:"sm",children:n.jsx(i,{multiple:!0,value:e,onValueChange:t,name:"stack","aria-label":"Project stack",placeholder:"Add technology…",children:u()})})},play:async({canvasElement:r})=>{const e=m(r),t=m(document.body),s=e.getByRole("combobox"),l=e.getByRole("button",{name:"Remove React"});await o.click(s),await a(t.queryByRole("checkbox")).not.toBeInTheDocument(),await o.click(l),await a(e.queryByRole("button",{name:"Remove React"})).not.toBeInTheDocument(),await y(()=>a(s).toHaveFocus())},parameters:{controls:{disable:!0}}},f={render:()=>n.jsx(p,{w:"224",children:n.jsx(i,{multiple:!0,defaultValue:["storybook","floating-ui","typescript"],name:"narrow-stack","aria-label":"Narrow project stack",placeholder:"Add…",children:u()})}),parameters:{controls:{disable:!0}}},C={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{multiple:!0,limitTags:2,defaultValue:["react","typescript","storybook","panda","floating-ui"],name:"limited-stack","aria-label":"Limited project stack",children:u()})}),play:async({canvasElement:r})=>{const e=m(r);await a(e.getByText("+3")).toBeInTheDocument(),await o.click(e.getByRole("combobox")),await a(e.queryByText("+3")).not.toBeInTheDocument(),await a(e.getByRole("button",{name:"Remove Floating UI"})).toBeInTheDocument()},parameters:{controls:{disable:!0}}},A={render:()=>n.jsx(p,{display:"grid",gap:"12",w:"sm",children:["sm","md","lg","xl"].map(r=>n.jsx(i,{size:r,defaultValue:"react",name:`technology-${r}`,"aria-label":`${r} autocomplete`,children:u()},r))}),parameters:{controls:{disable:!0}}},V={render:()=>n.jsxs(p,{display:"grid",gap:"12",w:"sm",children:[n.jsx(i,{name:"default","aria-label":"Default",children:u()}),n.jsx(i,{name:"valid","aria-label":"Valid",valid:!0,children:u()}),n.jsx(i,{name:"invalid","aria-label":"Invalid",invalid:!0,children:u()}),n.jsx(i,{name:"error","aria-label":"Error",error:!0,children:u()})]}),parameters:{controls:{disable:!0}}},T={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{multiple:!0,disabled:!0,defaultValue:["react","typescript"],name:"disabled-stack","aria-label":"Disabled technologies",children:u()})}),play:async({canvasElement:r})=>{const e=m(r);await a(e.getByRole("combobox")).toBeDisabled(),await a(e.getByRole("button",{name:"Remove React"})).toBeDisabled()},parameters:{controls:{disable:!0}}},k={render:()=>n.jsx(p,{w:"sm",children:n.jsxs(i,{name:"framework","aria-label":"Framework",children:[n.jsx(_,{value:"react",label:"React"}),n.jsx(_,{value:"legacy",label:"Legacy framework",disabled:!0}),n.jsx(_,{value:"storybook",label:"Storybook"})]})}),parameters:{controls:{disable:!0}}},E={render:function(){const[e,t]=h.useState(null),[s,l]=h.useState(!1);return n.jsx(p,{w:"sm",children:n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(t,l),getCreateOptionLabel:c=>`Search for “${c}”`,name:"custom-technology","aria-label":"Technology",placeholder:"Search or choose…",children:u()})})},play:async({canvasElement:r})=>{const e=m(r),t=e.getByRole("combobox"),s=m(document.body);await o.type(t,"Script");let l=s.getAllByRole("option");await a(l[0]).toHaveAccessibleName(/search for “script”/i),await a(l[1]).toHaveAccessibleName(/typescript type safety/i),await o.keyboard("{Enter}");const c=e.getByRole("button",{name:"Remove Script"});await a(c).toBeInTheDocument(),await a(c.parentElement).toHaveAttribute("data-new","true"),await o.click(c),await o.click(t),await o.clear(t),await o.type(t,"React"),l=s.getAllByRole("option"),await a(l[0]).toHaveAccessibleName(/search for “react”/i),await a(s.getByRole("option",{name:/react ui library/i})).toBeInTheDocument(),await o.keyboard("{ArrowDown}"),await o.keyboard("{Enter}");const d=e.getByRole("button",{name:"Remove React"});await a(d).toBeInTheDocument(),await a(d.parentElement).not.toHaveAttribute("data-new")},parameters:{controls:{disable:!0}}},S={render:function(){const[e,t]=h.useState("ABC"),[s,l]=h.useState(!0);return n.jsx(p,{w:"sm",children:n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(t,l),getCreateOptionLabel:c=>`Search for “${c}”`,name:"controlled-custom","aria-label":"Part search",children:u()})})},play:async({canvasElement:r})=>{const t=m(r).getByRole("button",{name:"Remove ABC"});await a(t.parentElement).toHaveAttribute("data-new","true")},parameters:{controls:{disable:!0}}},O={render:function(){const[e,t]=h.useState("react"),[s,l]=h.useState(!0);return n.jsx(p,{w:"sm",children:n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(t,l),getCreateOptionLabel:c=>`Search for “${c}”`,name:"hydrated-custom-match","aria-label":"Part search with catalog collision",children:u()})})},play:async({canvasElement:r})=>{const t=m(r).getByRole("button",{name:"Remove react"});await a(t.parentElement).toHaveAttribute("data-new","true")},parameters:{controls:{disable:!0}}},D={render:function(){const[e,t]=h.useState(null),[s,l]=h.useState(!1);return n.jsxs(p,{w:"sm",display:"flex",flexDirection:"column",gap:"12",children:[n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(t,l),getCreateOptionLabel:c=>`Search for “${c}”`,name:"blur-commit","aria-label":"Vendor search",children:u()}),n.jsx(Q,{type:"button",children:"Next field"})]})},play:async({canvasElement:r})=>{const e=m(r),t=e.getByRole("combobox"),s=m(document.body);await o.type(t,"Acme"),await o.tab();const l=e.getByRole("button",{name:"Remove Acme"});await a(l).toBeInTheDocument(),await a(l.parentElement).toHaveAttribute("data-new","true"),await o.click(l),await o.click(t),await o.type(t,"React"),await a(s.getByRole("option",{name:/search for “react”/i})).toBeInTheDocument(),await o.keyboard("{ArrowDown}"),await o.tab();const c=e.getByRole("button",{name:"Remove React"});await a(c.parentElement).not.toHaveAttribute("data-new","true"),await o.click(c),await o.click(t),await o.type(t,"abc"),await o.keyboard("{Escape}"),await a(t).toHaveValue(""),await o.tab(),await a(e.queryByRole("button",{name:"Remove abc"})).not.toBeInTheDocument()},parameters:{controls:{disable:!0}}},H={name:"Blur Applies The Highlighted Option",render:function(){const[e,t]=h.useState(null),[s,l]=h.useState(!1),[c,d]=h.useState(null);return n.jsxs(p,{w:"sm",display:"flex",flexDirection:"column",gap:"12",children:[n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(t,l),getCreateOptionLabel:g=>`Search for “${g}”`,"aria-label":"Search",children:u()}),n.jsx(i,{value:c,onValueChange:d,"aria-label":"Technology",children:u()}),n.jsx(Q,{type:"button",children:"Next field"})]})},play:async({canvasElement:r})=>{const e=m(r),t=e.getByRole("combobox",{name:"Search"}),s=e.getByRole("combobox",{name:"Technology"});await o.click(t),await o.type(t,"type"),await o.tab();const l=await e.findByRole("button",{name:"Remove type"});await a(l.parentElement).toHaveAttribute("data-new","true"),await o.click(l),await o.click(t),await o.type(t,"type"),await o.keyboard("{ArrowDown}"),await o.tab();const c=await e.findByRole("button",{name:"Remove TypeScript"});await a(c.parentElement).not.toHaveAttribute("data-new","true"),await a(t).toHaveValue(""),await o.click(s),await o.type(s,"type"),await o.tab(),await y(()=>a(e.getAllByRole("button",{name:"Remove TypeScript"})).toHaveLength(2));const d=e.getAllByRole("button",{name:"Remove TypeScript"});await o.click(d[1]),await o.click(s),await o.tab(),await a(e.getByRole("button",{name:"Next field"})).toHaveFocus(),await a(e.getAllByRole("button",{name:/^Remove /})).toHaveLength(1),await o.click(s),await o.type(s,"zzz"),await o.tab(),await y(()=>a(s).toHaveValue("")),await a(e.getAllByRole("button",{name:/^Remove /})).toHaveLength(1)},parameters:{controls:{disable:!0}}},I={name:"Test: blur applies the highlighted option, multiple and loading",tags:["!dev","!autodocs"],render:()=>n.jsxs(p,{w:"sm",display:"flex",flexDirection:"column",gap:"12",children:[n.jsx(i,{multiple:!0,"aria-label":"Tools",children:u()}),n.jsx(i,{loading:!0,"aria-label":"Loading tools",children:u()}),n.jsx(Q,{type:"button",children:"Next field"})]}),play:async({canvasElement:r})=>{const e=m(r),t=e.getByRole("combobox",{name:"Tools"}),s=e.getByRole("combobox",{name:"Loading tools"});await o.click(t),await o.type(t,"vit"),await o.tab(),await a(await e.findByRole("button",{name:"Remove Vite"})).toBeInTheDocument(),await a(t).toHaveValue(""),await o.click(s),await o.type(s,"type"),await o.tab(),await y(()=>a(s).toHaveValue("")),await a(e.getAllByRole("button",{name:/^Remove /})).toHaveLength(1),await a(e.getByRole("button",{name:"Next field"})).toHaveFocus()},parameters:{controls:{disable:!0}}},j={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{defaultOpen:!0,name:"scrollable","aria-label":"Scrollable technologies",children:u(w)})}),parameters:{controls:{disable:!0}}},L={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{loading:!0,defaultOpen:!0,name:"loading","aria-label":"Loading technologies"})}),parameters:{controls:{disable:!0}}},F={render:function(){const[e,t]=h.useState(()=>w.slice(0,8)),[s,l]=h.useState(!1),c=e.length<w.length,d=()=>{s||!c||(l(!0),window.setTimeout(()=>{t(g=>w.slice(0,g.length+4)),l(!1)},200))};return n.jsx(p,{w:"sm",children:n.jsx(i,{defaultOpen:!0,name:"infinite","aria-label":"Technology with more results",hasMore:c,loadingMore:s,onLoadMore:d,children:u(e)})})},parameters:{controls:{disable:!0}}},M={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{defaultInputValue:"angular",defaultOpen:!0,name:"empty","aria-label":"Technology with no matches",children:u()})}),parameters:{controls:{disable:!0}}},q={render:function(){const[e,t]=h.useState("");return n.jsxs(p,{display:"grid",gap:"8",w:"sm",children:[n.jsx(i,{inputValue:e,onInputValueChange:t,name:"controlled-input","aria-label":"Controlled query",children:u()}),n.jsx(p,{color:"text.subtle",children:`Query: ${e||"empty"}`})]})},parameters:{controls:{disable:!0}}},P={render:function(){const[e,t]=h.useState(!1),[s,l]=h.useState(0),c=d=>{t(d),l(g=>g+1)};return n.jsxs(p,{display:"grid",gap:"8",w:"sm",children:[n.jsx(Q,{onClick:()=>t(d=>!d),children:"Toggle suggestions"}),n.jsx(i,{open:e,onOpenChange:c,name:"controlled-open","aria-label":"Controlled suggestions",children:u()}),n.jsx(p,{color:"text.subtle",children:`Open changes: ${s}`})]})},play:async({canvasElement:r})=>{const e=m(r),t=e.getByRole("combobox");await o.click(t),await a(e.getByText("Open changes: 1")).toBeInTheDocument(),await o.keyboard("{Escape}"),await a(e.getByText("Open changes: 2")).toBeInTheDocument(),await a(t).toHaveAttribute("aria-expanded","false")},parameters:{controls:{disable:!0}}},$={name:"Ex: With FormField",render:()=>n.jsx(p,{w:"sm",children:n.jsx(At,{label:"Primary technology",labelFor:"primary-technology",helpText:"Choose the technology this project depends on most.",children:n.jsx(i,{id:"primary-technology",name:"primaryTechnology",children:u()})})}),parameters:{controls:{disable:!0}}},N={name:"Ex: Custom Search Filter",render:function(){const[e,t]=h.useState(null),[s,l]=h.useState(!1);return n.jsx(p,{w:"md",children:n.jsx(At,{label:"Technology",labelFor:"project-stack",helpText:"Type to search. Enter or blur keeps a contains search; arrow to a catalog row and Enter for an exact pick. Custom values are single-select only.",children:n.jsx(i,{id:"project-stack",name:"projectStack",allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(t,l),getCreateOptionLabel:c=>`Search for “${c}”`,placeholder:"Search or choose…",children:u(w)})})})},parameters:{controls:{disable:!0}}},z={name:"Ex: Keyboard Selection",render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{name:"keyboard","aria-label":"Keyboard selection",children:u()})}),play:async({canvasElement:r})=>{const e=m(r),t=e.getByRole("combobox");await o.click(t),await a(t).toHaveAttribute("aria-expanded","true"),await a(t).toHaveAttribute("aria-activedescendant"),await o.keyboard("{Enter}"),await a(t).toHaveValue(""),await a(e.getByRole("button",{name:"Remove React"})).toBeInTheDocument()},parameters:{controls:{disable:!0}}},K={name:"Ex: Keyboard Token Editing",render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{multiple:!0,defaultValue:["react","typescript"],name:"token-editing","aria-label":"Token editing",children:u()})}),play:async({canvasElement:r})=>{const e=m(r),t=e.getByRole("combobox"),s=e.getByRole("button",{name:"Remove TypeScript"});await o.click(t),await o.keyboard("{Backspace}"),await y(()=>a(s).toHaveFocus()),await a(s).toBeInTheDocument();let l=!0;const c=new MutationObserver(()=>{r.contains(r.ownerDocument.activeElement)||(l=!1)});c.observe(r,{childList:!0,subtree:!0});try{await o.keyboard("{Backspace}"),await y(()=>a(e.queryByRole("button",{name:"Remove TypeScript"})).not.toBeInTheDocument()),await y(()=>a(e.getByRole("button",{name:"Remove React"})).toHaveFocus())}finally{c.disconnect()}await a(l).toBe(!0),await m(document.body).findByRole("listbox")},parameters:{controls:{disable:!0}}},W={name:"Ex: Test Id Reaches The Listbox",render:()=>n.jsx(p,{w:"sm","data-testid":"filters",children:n.jsx(i,{"data-testid":"technology","aria-label":"Technology",children:u()})}),play:async({canvasElement:r})=>{const e=m(r),t=m(r.ownerDocument.body),s=e.getByTestId("technology"),l=e.getByRole("combobox");await a(s).not.toBe(l),await a(s).toContainElement(l),await a(l).not.toHaveAttribute("data-testid"),await a(l).toHaveAttribute("data-ds-part","trigger"),await a(s).not.toHaveAttribute("data-ds-part"),await o.click(l);const c=await t.findByRole("listbox");await a(s.contains(c)).toBe(!1);const d=c.closest("[data-ds-chain]");await a(d).toHaveAttribute("data-ds-chain","filters>technology"),await a(d==null?void 0:d.getAttribute("data-ds-chain")).not.toContain("trigger")},parameters:{controls:{disable:!0}}},U={name:"Test: data-ds-component",render:()=>n.jsxs(p,{display:"flex",flexDirection:"column",gap:"8",w:"sm",children:[n.jsx(i,{"data-testid":"ds-default","aria-label":"Default technology",children:u()}),n.jsx(i,{"data-testid":"ds-override","data-ds-component":"TechnologyPicker","aria-label":"Overridden technology",children:u()})]}),play:async({canvasElement:r})=>{const e=m(r),t=m(r.ownerDocument.body),s=e.getByTestId("ds-default");await a(s).toHaveAttribute("data-ds-component","Autocomplete");const l=e.getByRole("combobox",{name:"Default technology"});await a(l).toHaveAttribute("data-ds-part","trigger"),await a(l).not.toHaveAttribute("data-ds-component");const c=e.getByTestId("ds-override");await a(c).toHaveAttribute("data-ds-component","TechnologyPicker"),await a(e.getByRole("combobox",{name:"Overridden technology"})).not.toHaveAttribute("data-ds-component"),await o.click(l);const d=await t.findByRole("listbox");await a(d).not.toHaveAttribute("data-ds-component","Autocomplete"),await a(d).not.toHaveAttribute("data-ds-component","TechnologyPicker")},parameters:{controls:{disable:!0}}},Wt=["Default","Filtering","Selected","Multiple","MultipleLongValues","LimitTags","Sizes","ValidationStates","Disabled","DisabledOptions","AllowCustomValue","ControlledCustomValueChip","HydratedCustomValueMatchingOption","CommitCustomValueOnBlur","BlurAppliesHighlightedOption","BlurAppliesHighlightedOptionEdges","ScrollableListbox","Loading","InfiniteLoading","EmptyResults","ControlledInput","ControlledOpen","WithFormField","TechnologyAssignmentExample","KeyboardSelection","KeyboardTokenEditing","TestIdReachesPortaledListbox","DsComponentAttribute"];var Y,G,J;v.parameters={...v.parameters,docs:{...(Y=v.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: function DefaultRender(args) {
    const [value, setValue] = useState<string | null>(null);
    return <Box w="xs">
        <Autocomplete {...args} multiple={false} value={value} defaultValue={undefined} onValueChange={setValue} onChange={undefined} name="technology">
          {renderOptions()}
        </Autocomplete>
      </Box>;
  }
}`,...(J=(G=v.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var X,Z,ee;x.parameters={...x.parameters,docs:{...(X=x.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <Box w="xs">
      <Autocomplete name="technology-filter" aria-label="Filter technologies">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const input = canvas.getByRole('combobox');
    await userEvent.type(input, 'typ');
    await expect(body.getByRole('option', {
      name: /typescript type safety/i
    })).toBeInTheDocument();
    await expect(body.queryByRole('option', {
      name: /storybook/i
    })).not.toBeInTheDocument();
    await userEvent.clear(input);
    await userEvent.type(input, 'workshop');
    // Testing Library computes this name without the space before the <mark>
    // highlight ("Storybook Componentworkshop"); browsers keep it.
    const descriptionMatch = await body.findByRole('option', {
      name: /storybook component\\s*workshop/i
    });
    await expect(within(descriptionMatch).getByText('workshop', {
      selector: 'mark'
    })).toBeInTheDocument();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ee=(Z=x.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var te,ne,ae;B.parameters={...B.parameters,docs:{...(te=B.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: args => <Box w="xs">
      <Autocomplete {...args} multiple={false} value={undefined} defaultValue="react" onValueChange={undefined} onChange={undefined} name="technology">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', {
      name: 'Technology'
    });
    await expect(input).toHaveValue('');
    await expect(canvas.getByRole('button', {
      name: 'Remove React'
    })).toBeInTheDocument();
    await userEvent.click(input);
    await userEvent.keyboard('P');
    await expect(input).toHaveValue('P');
    await expect(canvas.queryByRole('button', {
      name: 'Remove React'
    })).not.toBeInTheDocument();
  }
}`,...(ae=(ne=B.parameters)==null?void 0:ne.docs)==null?void 0:ae.source}}};var oe,re,se;R.parameters={...R.parameters,docs:{...(oe=R.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: function MultipleRender() {
    const [value, setValue] = useState<string[]>(['react', 'typescript', 'storybook']);
    return <Box w="sm">
        <Autocomplete multiple value={value} onValueChange={setValue} name="stack" aria-label="Project stack" placeholder="Add technology…">
          {renderOptions()}
        </Autocomplete>
      </Box>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const input = canvas.getByRole('combobox');
    const removeReact = canvas.getByRole('button', {
      name: 'Remove React'
    });
    await userEvent.click(input);
    await expect(body.queryByRole('checkbox')).not.toBeInTheDocument();
    await userEvent.click(removeReact);
    await expect(canvas.queryByRole('button', {
      name: 'Remove React'
    })).not.toBeInTheDocument();
    // Focus returns to the input after the removal commits.
    await waitFor(() => expect(input).toHaveFocus());
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(se=(re=R.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var le,ie,ce;f.parameters={...f.parameters,docs:{...(le=f.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: () => <Box w="224">
      <Autocomplete multiple defaultValue={['storybook', 'floating-ui', 'typescript']} name="narrow-stack" aria-label="Narrow project stack" placeholder="Add…">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ce=(ie=f.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};var ue,pe,me;C.parameters={...C.parameters,docs:{...(ue=C.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  render: () => <Box w="sm">
      <Autocomplete multiple limitTags={2} defaultValue={['react', 'typescript', 'storybook', 'panda', 'floating-ui']} name="limited-stack" aria-label="Limited project stack">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('+3')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('combobox'));
    await expect(canvas.queryByText('+3')).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Remove Floating UI'
    })).toBeInTheDocument();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(me=(pe=C.parameters)==null?void 0:pe.docs)==null?void 0:me.source}}};var de,he,ye;A.parameters={...A.parameters,docs:{...(de=A.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: () => <Box display="grid" gap="12" w="sm">
      {(['sm', 'md', 'lg', 'xl'] as const).map(size => <Autocomplete key={size} size={size} defaultValue="react" name={\`technology-\${size}\`} aria-label={\`\${size} autocomplete\`}>
          {renderOptions()}
        </Autocomplete>)}
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ye=(he=A.parameters)==null?void 0:he.docs)==null?void 0:ye.source}}};var be,ge,we;V.parameters={...V.parameters,docs:{...(be=V.parameters)==null?void 0:be.docs,source:{originalSource:`{
  render: () => <Box display="grid" gap="12" w="sm">
      <Autocomplete name="default" aria-label="Default">
        {renderOptions()}
      </Autocomplete>
      <Autocomplete name="valid" aria-label="Valid" valid>
        {renderOptions()}
      </Autocomplete>
      <Autocomplete name="invalid" aria-label="Invalid" invalid>
        {renderOptions()}
      </Autocomplete>
      <Autocomplete name="error" aria-label="Error" error>
        {renderOptions()}
      </Autocomplete>
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(we=(ge=V.parameters)==null?void 0:ge.docs)==null?void 0:we.source}}};var ve,xe,Be;T.parameters={...T.parameters,docs:{...(ve=T.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  render: () => <Box w="sm">
      <Autocomplete multiple disabled defaultValue={['react', 'typescript']} name="disabled-stack" aria-label="Disabled technologies">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('combobox')).toBeDisabled();
    await expect(canvas.getByRole('button', {
      name: 'Remove React'
    })).toBeDisabled();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Be=(xe=T.parameters)==null?void 0:xe.docs)==null?void 0:Be.source}}};var Re,fe,Ce;k.parameters={...k.parameters,docs:{...(Re=k.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  render: () => <Box w="sm">
      <Autocomplete name="framework" aria-label="Framework">
        <Option value="react" label="React" />
        <Option value="legacy" label="Legacy framework" disabled />
        <Option value="storybook" label="Storybook" />
      </Autocomplete>
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Ce=(fe=k.parameters)==null?void 0:fe.docs)==null?void 0:Ce.source}}};var Ae,Ve,Te;E.parameters={...E.parameters,docs:{...(Ae=E.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  render: function AllowCustomValueRender() {
    const [value, setValue] = useState<string | null>(null);
    const [isCustomValue, setIsCustomValue] = useState(false);
    return <Box w="sm">
        <Autocomplete allowCustomValue value={value} isCustomValue={isCustomValue} onValueChange={handleCustomValueChange(setValue, setIsCustomValue)} getCreateOptionLabel={query => \`Search for “\${query}”\`} name="custom-technology" aria-label="Technology" placeholder="Search or choose…">
          {renderOptions()}
        </Autocomplete>
      </Box>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    const body = within(document.body);
    await userEvent.type(input, 'Script');
    let options = body.getAllByRole('option');
    await expect(options[0]).toHaveAccessibleName(/search for “script”/i);
    await expect(options[1]).toHaveAccessibleName(/typescript type safety/i);
    await userEvent.keyboard('{Enter}');
    const removeScript = canvas.getByRole('button', {
      name: 'Remove Script'
    });
    await expect(removeScript).toBeInTheDocument();
    await expect(removeScript.parentElement).toHaveAttribute('data-new', 'true');
    await userEvent.click(removeScript);
    await userEvent.click(input);
    await userEvent.clear(input);
    await userEvent.type(input, 'React');
    options = body.getAllByRole('option');
    await expect(options[0]).toHaveAccessibleName(/search for “react”/i);
    await expect(body.getByRole('option', {
      name: /react ui library/i
    })).toBeInTheDocument();
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('{Enter}');
    const removeReact = canvas.getByRole('button', {
      name: 'Remove React'
    });
    await expect(removeReact).toBeInTheDocument();
    await expect(removeReact.parentElement).not.toHaveAttribute('data-new');
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Te=(Ve=E.parameters)==null?void 0:Ve.docs)==null?void 0:Te.source}}};var ke,Ee,Se;S.parameters={...S.parameters,docs:{...(ke=S.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  render: function ControlledCustomValueChipRender() {
    const [value, setValue] = useState<string | null>('ABC');
    const [isCustomValue, setIsCustomValue] = useState(true);
    return <Box w="sm">
        <Autocomplete allowCustomValue value={value} isCustomValue={isCustomValue} onValueChange={handleCustomValueChange(setValue, setIsCustomValue)} getCreateOptionLabel={query => \`Search for “\${query}”\`} name="controlled-custom" aria-label="Part search">
          {renderOptions()}
        </Autocomplete>
      </Box>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const removeChip = canvas.getByRole('button', {
      name: 'Remove ABC'
    });
    await expect(removeChip.parentElement).toHaveAttribute('data-new', 'true');
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Se=(Ee=S.parameters)==null?void 0:Ee.docs)==null?void 0:Se.source}}};var Oe,De,He;O.parameters={...O.parameters,docs:{...(Oe=O.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  render: function HydratedCustomValueMatchingOptionRender() {
    const [value, setValue] = useState<string | null>('react');
    const [isCustomValue, setIsCustomValue] = useState(true);
    return <Box w="sm">
        <Autocomplete allowCustomValue value={value} isCustomValue={isCustomValue} onValueChange={handleCustomValueChange(setValue, setIsCustomValue)} getCreateOptionLabel={query => \`Search for “\${query}”\`} name="hydrated-custom-match" aria-label="Part search with catalog collision">
          {renderOptions()}
        </Autocomplete>
      </Box>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const removeChip = canvas.getByRole('button', {
      name: 'Remove react'
    });
    await expect(removeChip.parentElement).toHaveAttribute('data-new', 'true');
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(He=(De=O.parameters)==null?void 0:De.docs)==null?void 0:He.source}}};var Ie,je,Le;D.parameters={...D.parameters,docs:{...(Ie=D.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  render: function CommitCustomValueOnBlurRender() {
    const [value, setValue] = useState<string | null>(null);
    const [isCustomValue, setIsCustomValue] = useState(false);
    return <Box w="sm" display="flex" flexDirection="column" gap="12">
        <Autocomplete allowCustomValue value={value} isCustomValue={isCustomValue} onValueChange={handleCustomValueChange(setValue, setIsCustomValue)} getCreateOptionLabel={query => \`Search for “\${query}”\`} name="blur-commit" aria-label="Vendor search">
          {renderOptions()}
        </Autocomplete>
        <Button type="button">Next field</Button>
      </Box>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    const body = within(document.body);
    await userEvent.type(input, 'Acme');
    await userEvent.tab();
    const removeChip = canvas.getByRole('button', {
      name: 'Remove Acme'
    });
    await expect(removeChip).toBeInTheDocument();
    await expect(removeChip.parentElement).toHaveAttribute('data-new', 'true');
    await userEvent.click(removeChip);
    await userEvent.click(input);
    await userEvent.type(input, 'React');
    await expect(body.getByRole('option', {
      name: /search for “react”/i
    })).toBeInTheDocument();
    // Arrowing to the React option highlights it, so Tab applies the
    // option, not the typed text.
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.tab();
    const removeReact = canvas.getByRole('button', {
      name: 'Remove React'
    });
    await expect(removeReact.parentElement).not.toHaveAttribute('data-new', 'true');
    await userEvent.click(removeReact);
    await userEvent.click(input);
    await userEvent.type(input, 'abc');
    await userEvent.keyboard('{Escape}');
    await expect(input).toHaveValue('');
    await userEvent.tab();
    await expect(canvas.queryByRole('button', {
      name: 'Remove abc'
    })).not.toBeInTheDocument();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Le=(je=D.parameters)==null?void 0:je.docs)==null?void 0:Le.source}}};var Fe,Me,qe;H.parameters={...H.parameters,docs:{...(Fe=H.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  name: 'Blur Applies The Highlighted Option',
  render: function BlurAppliesHighlightedOptionRender() {
    const [vendor, setVendor] = useState<string | null>(null);
    const [isCustomVendor, setIsCustomVendor] = useState(false);
    const [technology, setTechnology] = useState<string | null>(null);
    return <Box w="sm" display="flex" flexDirection="column" gap="12">
        <Autocomplete allowCustomValue value={vendor} isCustomValue={isCustomVendor} onValueChange={handleCustomValueChange(setVendor, setIsCustomVendor)} getCreateOptionLabel={query => \`Search for “\${query}”\`} aria-label="Search">
          {renderOptions()}
        </Autocomplete>
        <Autocomplete value={technology} onValueChange={setTechnology} aria-label="Technology">
          {renderOptions()}
        </Autocomplete>
        <Button type="button">Next field</Button>
      </Box>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole('combobox', {
      name: 'Search'
    });
    const technology = canvas.getByRole('combobox', {
      name: 'Technology'
    });

    // The highlighted row is the custom "Search for" row, so Tab applies the
    // typed text.
    await userEvent.click(search);
    await userEvent.type(search, 'type');
    await userEvent.tab();
    const customChip = await canvas.findByRole('button', {
      name: 'Remove type'
    });
    await expect(customChip.parentElement).toHaveAttribute('data-new', 'true');
    await userEvent.click(customChip);

    // Arrow down to an option, and Tab applies that option.
    await userEvent.click(search);
    await userEvent.type(search, 'type');
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.tab();
    const exactChip = await canvas.findByRole('button', {
      name: 'Remove TypeScript'
    });
    await expect(exactChip.parentElement).not.toHaveAttribute('data-new', 'true');
    await expect(search).toHaveValue('');

    // Without custom values, the first match is highlighted, so Tab applies
    // it.
    await userEvent.click(technology);
    await userEvent.type(technology, 'type');
    await userEvent.tab();
    // The Search chip already matches, so wait until the deferred blur adds
    // the second chip before reading the list.
    await waitFor(() => expect(canvas.getAllByRole('button', {
      name: 'Remove TypeScript'
    })).toHaveLength(2));
    const technologyChips = canvas.getAllByRole('button', {
      name: 'Remove TypeScript'
    });
    await userEvent.click(technologyChips[1] as HTMLElement);

    // Tabbing through an empty field applies nothing, though focus
    // highlights the first option.
    await userEvent.click(technology);
    await userEvent.tab();
    await expect(canvas.getByRole('button', {
      name: 'Next field'
    })).toHaveFocus();
    await expect(canvas.getAllByRole('button', {
      name: /^Remove /
    })).toHaveLength(1);

    // With no match there is nothing to apply, so the typed text is cleared.
    await userEvent.click(technology);
    await userEvent.type(technology, 'zzz');
    await userEvent.tab();
    await waitFor(() => expect(technology).toHaveValue(''));
    await expect(canvas.getAllByRole('button', {
      name: /^Remove /
    })).toHaveLength(1);
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(qe=(Me=H.parameters)==null?void 0:Me.docs)==null?void 0:qe.source}}};var Pe,$e,Ne;I.parameters={...I.parameters,docs:{...(Pe=I.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  name: 'Test: blur applies the highlighted option, multiple and loading',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  render: () => <Box w="sm" display="flex" flexDirection="column" gap="12">
      <Autocomplete multiple aria-label="Tools">
        {renderOptions()}
      </Autocomplete>
      <Autocomplete loading aria-label="Loading tools">
        {renderOptions()}
      </Autocomplete>
      <Button type="button">Next field</Button>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const tools = canvas.getByRole('combobox', {
      name: 'Tools'
    });
    const loadingTools = canvas.getByRole('combobox', {
      name: 'Loading tools'
    });

    // In a multiple field, Tab adds the highlighted option as a chip.
    await userEvent.click(tools);
    await userEvent.type(tools, 'vit');
    await userEvent.tab();
    await expect(await canvas.findByRole('button', {
      name: 'Remove Vite'
    })).toBeInTheDocument();
    await expect(tools).toHaveValue('');

    // While results load, the highlighted row may belong to an older query,
    // so Tab applies nothing and clears the typed text.
    await userEvent.click(loadingTools);
    await userEvent.type(loadingTools, 'type');
    await userEvent.tab();
    await waitFor(() => expect(loadingTools).toHaveValue(''));
    await expect(canvas.getAllByRole('button', {
      name: /^Remove /
    })).toHaveLength(1);
    // End with focus outside the fields, so no listbox is open.
    await expect(canvas.getByRole('button', {
      name: 'Next field'
    })).toHaveFocus();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Ne=($e=I.parameters)==null?void 0:$e.docs)==null?void 0:Ne.source}}};var ze,Ke,We;j.parameters={...j.parameters,docs:{...(ze=j.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  render: () => <Box w="sm">
      <Autocomplete defaultOpen name="scrollable" aria-label="Scrollable technologies">
        {renderOptions(extendedOptions)}
      </Autocomplete>
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(We=(Ke=j.parameters)==null?void 0:Ke.docs)==null?void 0:We.source}}};var Ue,_e,Qe;L.parameters={...L.parameters,docs:{...(Ue=L.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  render: () => <Box w="sm">
      <Autocomplete loading defaultOpen name="loading" aria-label="Loading technologies" />
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Qe=(_e=L.parameters)==null?void 0:_e.docs)==null?void 0:Qe.source}}};var Ye,Ge,Je;F.parameters={...F.parameters,docs:{...(Ye=F.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  render: function InfiniteLoadingRender() {
    const [options, setOptions] = useState(() => extendedOptions.slice(0, 8));
    const [loadingMore, setLoadingMore] = useState(false);
    const hasMore = options.length < extendedOptions.length;
    const loadMore = () => {
      if (loadingMore || !hasMore) {
        return;
      }
      setLoadingMore(true);
      window.setTimeout(() => {
        setOptions(currentOptions => extendedOptions.slice(0, currentOptions.length + 4));
        setLoadingMore(false);
      }, 200);
    };
    return <Box w="sm">
        <Autocomplete defaultOpen name="infinite" aria-label="Technology with more results" hasMore={hasMore} loadingMore={loadingMore} onLoadMore={loadMore}>
          {renderOptions(options)}
        </Autocomplete>
      </Box>;
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Je=(Ge=F.parameters)==null?void 0:Ge.docs)==null?void 0:Je.source}}};var Xe,Ze,et;M.parameters={...M.parameters,docs:{...(Xe=M.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  render: () => <Box w="sm">
      <Autocomplete defaultInputValue="angular" defaultOpen name="empty" aria-label="Technology with no matches">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(et=(Ze=M.parameters)==null?void 0:Ze.docs)==null?void 0:et.source}}};var tt,nt,at;q.parameters={...q.parameters,docs:{...(tt=q.parameters)==null?void 0:tt.docs,source:{originalSource:`{
  render: function ControlledInputRender() {
    const [inputValue, setInputValue] = useState('');
    return <Box display="grid" gap="8" w="sm">
        <Autocomplete inputValue={inputValue} onInputValueChange={setInputValue} name="controlled-input" aria-label="Controlled query">
          {renderOptions()}
        </Autocomplete>
        <Box color="text.subtle">{\`Query: \${inputValue || 'empty'}\`}</Box>
      </Box>;
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(at=(nt=q.parameters)==null?void 0:nt.docs)==null?void 0:at.source}}};var ot,rt,st;P.parameters={...P.parameters,docs:{...(ot=P.parameters)==null?void 0:ot.docs,source:{originalSource:`{
  render: function ControlledOpenRender() {
    const [open, setOpen] = useState(false);
    const [openChangeCount, setOpenChangeCount] = useState(0);
    const handleOpenChange = (nextOpen: boolean) => {
      setOpen(nextOpen);
      setOpenChangeCount(currentCount => currentCount + 1);
    };
    return <Box display="grid" gap="8" w="sm">
        <Button onClick={() => setOpen(currentOpen => !currentOpen)}>
          Toggle suggestions
        </Button>
        <Autocomplete open={open} onOpenChange={handleOpenChange} name="controlled-open" aria-label="Controlled suggestions">
          {renderOptions()}
        </Autocomplete>
        <Box color="text.subtle">{\`Open changes: \${openChangeCount}\`}</Box>
      </Box>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    await userEvent.click(input);
    await expect(canvas.getByText('Open changes: 1')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await expect(canvas.getByText('Open changes: 2')).toBeInTheDocument();
    await expect(input).toHaveAttribute('aria-expanded', 'false');
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(st=(rt=P.parameters)==null?void 0:rt.docs)==null?void 0:st.source}}};var lt,it,ct;$.parameters={...$.parameters,docs:{...(lt=$.parameters)==null?void 0:lt.docs,source:{originalSource:`{
  name: 'Ex: With FormField',
  render: () => <Box w="sm">
      <FormField label="Primary technology" labelFor="primary-technology" helpText="Choose the technology this project depends on most.">
        <Autocomplete id="primary-technology" name="primaryTechnology">
          {renderOptions()}
        </Autocomplete>
      </FormField>
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(ct=(it=$.parameters)==null?void 0:it.docs)==null?void 0:ct.source}}};var ut,pt,mt;N.parameters={...N.parameters,docs:{...(ut=N.parameters)==null?void 0:ut.docs,source:{originalSource:`{
  name: 'Ex: Custom Search Filter',
  render: function TechnologyAssignmentExampleRender() {
    const [value, setValue] = useState<string | null>(null);
    const [isCustomValue, setIsCustomValue] = useState(false);
    return <Box w="md">
        <FormField label="Technology" labelFor="project-stack" helpText="Type to search. Enter or blur keeps a contains search; arrow to a catalog row and Enter for an exact pick. Custom values are single-select only.">
          <Autocomplete id="project-stack" name="projectStack" allowCustomValue value={value} isCustomValue={isCustomValue} onValueChange={handleCustomValueChange(setValue, setIsCustomValue)} getCreateOptionLabel={query => \`Search for “\${query}”\`} placeholder="Search or choose…">
            {renderOptions(extendedOptions)}
          </Autocomplete>
        </FormField>
      </Box>;
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(mt=(pt=N.parameters)==null?void 0:pt.docs)==null?void 0:mt.source}}};var dt,ht,yt;z.parameters={...z.parameters,docs:{...(dt=z.parameters)==null?void 0:dt.docs,source:{originalSource:`{
  name: 'Ex: Keyboard Selection',
  render: () => <Box w="sm">
      <Autocomplete name="keyboard" aria-label="Keyboard selection">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    await userEvent.click(input);
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await expect(input).toHaveAttribute('aria-activedescendant');
    await userEvent.keyboard('{Enter}');
    await expect(input).toHaveValue('');
    await expect(canvas.getByRole('button', {
      name: 'Remove React'
    })).toBeInTheDocument();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(yt=(ht=z.parameters)==null?void 0:ht.docs)==null?void 0:yt.source}}};var bt,gt,wt;K.parameters={...K.parameters,docs:{...(bt=K.parameters)==null?void 0:bt.docs,source:{originalSource:`{
  name: 'Ex: Keyboard Token Editing',
  render: () => <Box w="sm">
      <Autocomplete multiple defaultValue={['react', 'typescript']} name="token-editing" aria-label="Token editing">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    const removeTypeScript = canvas.getByRole('button', {
      name: 'Remove TypeScript'
    });
    await userEvent.click(input);
    await userEvent.keyboard('{Backspace}');
    await waitFor(() => expect(removeTypeScript).toHaveFocus());
    await expect(removeTypeScript).toBeInTheDocument();
    // Catch focus falling to the document when the focused token is removed,
    // even if a later animation frame restores it before the final assertion.
    let focusStayedWithin = true;
    const observer = new MutationObserver(() => {
      if (!canvasElement.contains(canvasElement.ownerDocument.activeElement)) {
        focusStayedWithin = false;
      }
    });
    observer.observe(canvasElement, {
      childList: true,
      subtree: true
    });
    try {
      await userEvent.keyboard('{Backspace}');
      await waitFor(() => expect(canvas.queryByRole('button', {
        name: 'Remove TypeScript'
      })).not.toBeInTheDocument());
      await waitFor(() => expect(canvas.getByRole('button', {
        name: 'Remove React'
      })).toHaveFocus());
    } finally {
      observer.disconnect();
    }
    await expect(focusStayedWithin).toBe(true);
    // Focus stays on the previous token and the listbox stays open.
    await within(document.body).findByRole('listbox');
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(wt=(gt=K.parameters)==null?void 0:gt.docs)==null?void 0:wt.source}}};var vt,xt,Bt;W.parameters={...W.parameters,docs:{...(vt=W.parameters)==null?void 0:vt.docs,source:{originalSource:`{
  name: 'Ex: Test Id Reaches The Listbox',
  render: () => <Box w="sm" data-testid="filters">
      <Autocomplete data-testid="technology" aria-label="Technology">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const screen = within(canvasElement.ownerDocument.body);

    // The test id is written on the root, not on the combobox input, so the
    // chain scope it opens encloses the portal the input only sits beside.
    const root = canvas.getByTestId('technology');
    const input = canvas.getByRole('combobox');
    await expect(root).not.toBe(input);
    await expect(root).toContainElement(input);
    await expect(input).not.toHaveAttribute('data-testid');

    // The input keeps a stable query handle through \`data-ds-part\`, which the
    // component emits on its own. It marks the trigger only, never the root.
    await expect(input).toHaveAttribute('data-ds-part', 'trigger');
    await expect(root).not.toHaveAttribute('data-ds-part');
    await userEvent.click(input);
    const listbox = await screen.findByRole('listbox');

    // The listbox is portaled out of the root, so only the chain connects them.
    await expect(root.contains(listbox)).toBe(false);
    const chainRoot = listbox.closest('[data-ds-chain]');

    // The chain is built from \`data-testid\` alone, so the trigger's
    // \`data-ds-part\` contributes no node to it.
    await expect(chainRoot).toHaveAttribute('data-ds-chain', 'filters>technology');
    await expect(chainRoot?.getAttribute('data-ds-chain')).not.toContain('trigger');
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Bt=(xt=W.parameters)==null?void 0:xt.docs)==null?void 0:Bt.source}}};var Rt,ft,Ct;U.parameters={...U.parameters,docs:{...(Rt=U.parameters)==null?void 0:Rt.docs,source:{originalSource:`{
  name: 'Test: data-ds-component',
  render: () => <Box display="flex" flexDirection="column" gap="8" w="sm">
      <Autocomplete data-testid="ds-default" aria-label="Default technology">
        {renderOptions()}
      </Autocomplete>
      <Autocomplete data-testid="ds-override" data-ds-component="TechnologyPicker" aria-label="Overridden technology">
        {renderOptions()}
      </Autocomplete>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const screen = within(canvasElement.ownerDocument.body);

    // Emitted automatically on the root, without an author opting in.
    const root = canvas.getByTestId('ds-default');
    await expect(root).toHaveAttribute('data-ds-component', 'Autocomplete');

    // The combobox input is an inner part of the root, so it stays unmarked.
    const input = canvas.getByRole('combobox', {
      name: 'Default technology'
    });
    await expect(input).toHaveAttribute('data-ds-part', 'trigger');
    await expect(input).not.toHaveAttribute('data-ds-component');

    // An explicitly passed value wins, still on the root and not the input.
    const overriddenRoot = canvas.getByTestId('ds-override');
    await expect(overriddenRoot).toHaveAttribute('data-ds-component', 'TechnologyPicker');
    await expect(canvas.getByRole('combobox', {
      name: 'Overridden technology'
    })).not.toHaveAttribute('data-ds-component');

    // The portaled listbox is not the Autocomplete root either.
    await userEvent.click(input);
    const listbox = await screen.findByRole('listbox');
    await expect(listbox).not.toHaveAttribute('data-ds-component', 'Autocomplete');
    await expect(listbox).not.toHaveAttribute('data-ds-component', 'TechnologyPicker');
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Ct=(ft=U.parameters)==null?void 0:ft.docs)==null?void 0:Ct.source}}};export{E as AllowCustomValue,H as BlurAppliesHighlightedOption,I as BlurAppliesHighlightedOptionEdges,D as CommitCustomValueOnBlur,S as ControlledCustomValueChip,q as ControlledInput,P as ControlledOpen,v as Default,T as Disabled,k as DisabledOptions,U as DsComponentAttribute,M as EmptyResults,x as Filtering,O as HydratedCustomValueMatchingOption,F as InfiniteLoading,z as KeyboardSelection,K as KeyboardTokenEditing,C as LimitTags,L as Loading,R as Multiple,f as MultipleLongValues,j as ScrollableListbox,B as Selected,A as Sizes,N as TechnologyAssignmentExample,W as TestIdReachesPortaledListbox,V as ValidationStates,$ as WithFormField,Wt as __namedExportsOrder,Kt as default};
