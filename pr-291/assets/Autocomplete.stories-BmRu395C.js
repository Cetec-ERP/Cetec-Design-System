import{j as n,r as h,B as p}from"./iframe-D_d70ty2.js";import{B as v}from"./Button-CHWKiWKS.js";import{F as Et}from"./FormField-DaYHQm_-.js";import{A as i,O as Y}from"./Option-BRWZcFTG.js";import"./preload-helper-Be9__m2L.js";import"./Spinner-D8-GRfG3.js";import"./FieldContext-BR7TfcJA.js";import"./Label-BBDrRCvz.js";import"./useLocale-DCkdZ3T-.js";import"./dsPart-nnoJM9m6.js";import"./ListItem-Chmj25we.js";import"./HighlightText-C96arH3G.js";import"./Checkbox-9qMGdgG0.js";import"./Divider-YZKjPRJ8.js";import"./Toggle-BKUjeCmG.js";import"./Chip-CyjPzG7o.js";import"./FloatingLayerContext-DTxUASqx.js";const{expect:t,userEvent:o,waitFor:y,within:d}=__STORYBOOK_MODULE_TEST__,St=[{value:"react",label:"React",description:"UI library"},{value:"typescript",label:"TypeScript",description:"Type safety"},{value:"storybook",label:"Storybook",description:"Component workshop"},{value:"panda",label:"Panda CSS",description:"Design system styles"},{value:"floating-ui",label:"Floating UI",description:"Popup engine"},{value:"vite",label:"Vite",description:"Build tooling"}],w=[...St,{value:"vitest",label:"Vitest",description:"Unit testing"},{value:"playwright",label:"Playwright",description:"Browser testing"},{value:"eslint",label:"ESLint",description:"Code analysis"},{value:"prettier",label:"Prettier",description:"Code formatting"},{value:"react-router",label:"React Router",description:"Routing"},{value:"tanstack-query",label:"TanStack Query",description:"Data"}],u=(r=St)=>r.map(e=>n.jsx(Y,{value:e.value,label:e.label,description:e.description},e.value)),b=(r,e)=>(a,s)=>{r(a),e(s==="create-option")},Qt={title:"Components/Autocomplete",component:i,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Use Autocomplete when people benefit from filtering a set of options as they type. Matching uses case-insensitive substrings within each option label or description. Focusing the field opens its suggestions and activates the first available option. Use Select for a short fixed list and TextInput for unrestricted text."}}},args:{"aria-label":"Technology",placeholder:"Choose a technology…"},argTypes:{multiple:{control:"boolean"},limitTags:{control:"number"},allowCustomValue:{control:"boolean"},isCustomValue:{control:"boolean"},disabled:{control:"boolean"},error:{control:"boolean"},invalid:{control:"boolean"},valid:{control:"boolean"}}},x={render:function(e){const[a,s]=h.useState(null);return n.jsx(p,{w:"xs",children:n.jsx(i,{...e,multiple:!1,value:a,defaultValue:void 0,onValueChange:s,onChange:void 0,name:"technology",children:u()})})}},B={render:()=>n.jsx(p,{w:"xs",children:n.jsx(i,{name:"technology-filter","aria-label":"Filter technologies",children:u()})}),play:async({canvasElement:r})=>{const e=d(r),a=d(document.body),s=e.getByRole("combobox");await o.type(s,"typ"),await t(a.getByRole("option",{name:/typescript type safety/i})).toBeInTheDocument(),await t(a.queryByRole("option",{name:/storybook/i})).not.toBeInTheDocument(),await o.clear(s),await o.type(s,"workshop");const l=await a.findByRole("option",{name:/storybook component\s*workshop/i});await t(d(l).getByText("workshop",{selector:"mark"})).toBeInTheDocument()},parameters:{controls:{disable:!0}}},R={render:r=>n.jsx(p,{w:"xs",children:n.jsx(i,{...r,multiple:!1,value:void 0,defaultValue:"react",onValueChange:void 0,onChange:void 0,name:"technology",children:u()})}),play:async({canvasElement:r})=>{const e=d(r),a=e.getByRole("combobox",{name:"Technology"});await t(a).toHaveValue(""),await t(e.getByRole("button",{name:"Remove React"})).toBeInTheDocument(),await o.click(a),await o.keyboard("P"),await t(a).toHaveValue("P"),await t(e.queryByRole("button",{name:"Remove React"})).not.toBeInTheDocument()}},f={render:function(){const[e,a]=h.useState(["react","typescript","storybook"]);return n.jsx(p,{w:"sm",children:n.jsx(i,{multiple:!0,value:e,onValueChange:a,name:"stack","aria-label":"Project stack",placeholder:"Add technology…",children:u()})})},play:async({canvasElement:r})=>{const e=d(r),a=d(document.body),s=e.getByRole("combobox"),l=e.getByRole("button",{name:"Remove React"});await o.click(s),await t(a.queryByRole("checkbox")).not.toBeInTheDocument(),await o.click(l),await t(e.queryByRole("button",{name:"Remove React"})).not.toBeInTheDocument(),await y(()=>t(s).toHaveFocus())},parameters:{controls:{disable:!0}}},C={render:()=>n.jsx(p,{w:"224",children:n.jsx(i,{multiple:!0,defaultValue:["storybook","floating-ui","typescript"],name:"narrow-stack","aria-label":"Narrow project stack",placeholder:"Add…",children:u()})}),parameters:{controls:{disable:!0}}},A={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{multiple:!0,limitTags:2,defaultValue:["react","typescript","storybook","panda","floating-ui"],name:"limited-stack","aria-label":"Limited project stack",children:u()})}),play:async({canvasElement:r})=>{const e=d(r);await t(e.getByText("+3")).toBeInTheDocument(),await o.click(e.getByRole("combobox")),await t(e.queryByText("+3")).not.toBeInTheDocument(),await t(e.getByRole("button",{name:"Remove Floating UI"})).toBeInTheDocument()},parameters:{controls:{disable:!0}}},T={render:()=>n.jsx(p,{display:"grid",gap:"12",w:"sm",children:["sm","md","lg","xl"].map(r=>n.jsx(i,{size:r,defaultValue:"react",name:`technology-${r}`,"aria-label":`${r} autocomplete`,children:u()},r))}),parameters:{controls:{disable:!0}}},V={render:()=>n.jsxs(p,{display:"grid",gap:"12",w:"sm",children:[n.jsx(i,{name:"default","aria-label":"Default",children:u()}),n.jsx(i,{name:"valid","aria-label":"Valid",valid:!0,children:u()}),n.jsx(i,{name:"invalid","aria-label":"Invalid",invalid:!0,children:u()}),n.jsx(i,{name:"error","aria-label":"Error",error:!0,children:u()})]}),parameters:{controls:{disable:!0}}},k={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{multiple:!0,disabled:!0,defaultValue:["react","typescript"],name:"disabled-stack","aria-label":"Disabled technologies",children:u()})}),play:async({canvasElement:r})=>{const e=d(r);await t(e.getByRole("combobox")).toBeDisabled(),await t(e.getByRole("button",{name:"Remove React"})).toBeDisabled()},parameters:{controls:{disable:!0}}},E={render:()=>n.jsx(p,{w:"sm",children:n.jsxs(i,{name:"framework","aria-label":"Framework",children:[n.jsx(Y,{value:"react",label:"React"}),n.jsx(Y,{value:"legacy",label:"Legacy framework",disabled:!0}),n.jsx(Y,{value:"storybook",label:"Storybook"})]})}),parameters:{controls:{disable:!0}}},S={render:function(){const[e,a]=h.useState(null),[s,l]=h.useState(!1);return n.jsx(p,{w:"sm",children:n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(a,l),getCreateOptionLabel:c=>`Search for “${c}”`,name:"custom-technology","aria-label":"Technology",placeholder:"Search or choose…",children:u()})})},play:async({canvasElement:r})=>{const e=d(r),a=e.getByRole("combobox"),s=d(document.body);await o.type(a,"Script");let l=s.getAllByRole("option");await t(l[0]).toHaveAccessibleName(/search for “script”/i),await t(l[1]).toHaveAccessibleName(/typescript type safety/i),await o.keyboard("{Enter}");const c=e.getByRole("button",{name:"Remove Script"});await t(c).toBeInTheDocument(),await t(c.parentElement).toHaveAttribute("data-new","true"),await o.click(c),await o.click(a),await o.clear(a),await o.type(a,"React"),l=s.getAllByRole("option"),await t(l[0]).toHaveAccessibleName(/search for “react”/i),await t(s.getByRole("option",{name:/react ui library/i})).toBeInTheDocument(),await o.keyboard("{ArrowDown}"),await o.keyboard("{Enter}");const m=e.getByRole("button",{name:"Remove React"});await t(m).toBeInTheDocument(),await t(m.parentElement).not.toHaveAttribute("data-new")},parameters:{controls:{disable:!0}}},O={render:function(){const[e,a]=h.useState("ABC"),[s,l]=h.useState(!0);return n.jsx(p,{w:"sm",children:n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(a,l),getCreateOptionLabel:c=>`Search for “${c}”`,name:"controlled-custom","aria-label":"Part search",children:u()})})},play:async({canvasElement:r})=>{const a=d(r).getByRole("button",{name:"Remove ABC"});await t(a.parentElement).toHaveAttribute("data-new","true")},parameters:{controls:{disable:!0}}},H={render:function(){const[e,a]=h.useState("react"),[s,l]=h.useState(!0);return n.jsx(p,{w:"sm",children:n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(a,l),getCreateOptionLabel:c=>`Search for “${c}”`,name:"hydrated-custom-match","aria-label":"Part search with catalog collision",children:u()})})},play:async({canvasElement:r})=>{const a=d(r).getByRole("button",{name:"Remove react"});await t(a.parentElement).toHaveAttribute("data-new","true")},parameters:{controls:{disable:!0}}},D={render:function(){const[e,a]=h.useState(null),[s,l]=h.useState(!1);return n.jsxs(p,{w:"sm",display:"flex",flexDirection:"column",gap:"12",children:[n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(a,l),getCreateOptionLabel:c=>`Search for “${c}”`,name:"blur-commit","aria-label":"Vendor search",children:u()}),n.jsx(v,{type:"button",children:"Next field"})]})},play:async({canvasElement:r})=>{const e=d(r),a=e.getByRole("combobox"),s=d(document.body);await o.type(a,"Acme"),await o.tab();const l=e.getByRole("button",{name:"Remove Acme"});await t(l).toBeInTheDocument(),await t(l.parentElement).toHaveAttribute("data-new","true"),await o.click(l),await o.click(a),await o.type(a,"React"),await t(s.getByRole("option",{name:/search for “react”/i})).toBeInTheDocument(),await o.keyboard("{ArrowDown}"),await o.tab();const c=e.getByRole("button",{name:"Remove React"});await t(c.parentElement).not.toHaveAttribute("data-new","true"),await o.click(c),await o.click(a),await o.type(a,"abc"),await o.keyboard("{Escape}"),await t(a).toHaveValue(""),await o.tab(),await t(e.queryByRole("button",{name:"Remove abc"})).not.toBeInTheDocument()},parameters:{controls:{disable:!0}}},I={name:"Blur Applies The Highlighted Option",render:function(){const[e,a]=h.useState(null),[s,l]=h.useState(!1),[c,m]=h.useState(null);return n.jsxs(p,{w:"sm",display:"flex",flexDirection:"column",gap:"12",children:[n.jsx(i,{allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(a,l),getCreateOptionLabel:g=>`Search for “${g}”`,"aria-label":"Search",children:u()}),n.jsx(i,{value:c,onValueChange:m,"aria-label":"Technology",children:u()}),n.jsx(v,{type:"button",children:"Next field"})]})},play:async({canvasElement:r})=>{const e=d(r),a=e.getByRole("combobox",{name:"Search"}),s=e.getByRole("combobox",{name:"Technology"});await o.click(a),await o.type(a,"type"),await o.tab();const l=await e.findByRole("button",{name:"Remove type"});await t(l.parentElement).toHaveAttribute("data-new","true"),await o.click(l),await o.click(a),await o.type(a,"type"),await o.keyboard("{ArrowDown}"),await o.tab();const c=await e.findByRole("button",{name:"Remove TypeScript"});await t(c.parentElement).not.toHaveAttribute("data-new","true"),await t(a).toHaveValue(""),await o.click(s),await o.type(s,"type"),await o.tab(),await y(()=>t(e.getAllByRole("button",{name:"Remove TypeScript"})).toHaveLength(2));const m=e.getAllByRole("button",{name:"Remove TypeScript"});await o.click(m[1]),await o.click(s),await o.tab(),await t(e.getByRole("button",{name:"Next field"})).toHaveFocus(),await t(e.getAllByRole("button",{name:/^Remove /})).toHaveLength(1),await o.click(s),await o.type(s,"zzz"),await o.tab(),await y(()=>t(s).toHaveValue("")),await t(e.getAllByRole("button",{name:/^Remove /})).toHaveLength(1)},parameters:{controls:{disable:!0}}},j={name:"Test: blur applies the highlighted option, multiple and loading",tags:["!dev","!autodocs"],render:()=>n.jsxs(p,{w:"sm",display:"flex",flexDirection:"column",gap:"12",children:[n.jsx(i,{multiple:!0,"aria-label":"Tools",children:u()}),n.jsx(i,{loading:!0,"aria-label":"Loading tools",children:u()}),n.jsx(v,{type:"button",children:"Next field"})]}),play:async({canvasElement:r})=>{const e=d(r),a=e.getByRole("combobox",{name:"Tools"}),s=e.getByRole("combobox",{name:"Loading tools"});await o.click(a),await o.type(a,"vit"),await o.tab(),await t(await e.findByRole("button",{name:"Remove Vite"})).toBeInTheDocument(),await t(a).toHaveValue(""),await o.click(s),await o.type(s,"type"),await o.tab(),await y(()=>t(s).toHaveValue("")),await t(e.getAllByRole("button",{name:/^Remove /})).toHaveLength(1),await t(e.getByRole("button",{name:"Next field"})).toHaveFocus()},parameters:{controls:{disable:!0}}},L={name:"Test: an explicit pick ends arrow-key intent, multiple",tags:["!dev","!autodocs"],render:()=>n.jsxs(p,{w:"sm",display:"flex",flexDirection:"column",gap:"12",children:[n.jsx(i,{multiple:!0,"aria-label":"Tools",children:u()}),n.jsx(v,{type:"button",children:"Next field"})]}),play:async({canvasElement:r})=>{const e=d(r),a=d(r.ownerDocument.body),s=e.getByRole("combobox",{name:"Tools"});await o.click(s),await o.type(s,"vit"),await o.keyboard("{ArrowDown}"),await o.click(await a.findByRole("option",{name:/vite build tooling/i})),await e.findByRole("button",{name:"Remove Vite"}),await y(()=>t(s).toHaveFocus()),await t(s).toHaveValue(""),await t(s).toHaveAttribute("aria-expanded","true"),await o.tab(),await y(()=>t(s).toHaveAttribute("aria-expanded","false")),await t(e.getByRole("button",{name:"Next field"})).toHaveFocus(),await t(e.getAllByRole("button",{name:/^Remove /})).toHaveLength(1),await t(e.queryByRole("button",{name:"Remove React"})).not.toBeInTheDocument()},parameters:{controls:{disable:!0}}},F={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{defaultOpen:!0,name:"scrollable","aria-label":"Scrollable technologies",children:u(w)})}),parameters:{controls:{disable:!0}}},M={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{loading:!0,defaultOpen:!0,name:"loading","aria-label":"Loading technologies"})}),parameters:{controls:{disable:!0}}},q={render:function(){const[e,a]=h.useState(()=>w.slice(0,8)),[s,l]=h.useState(!1),c=e.length<w.length,m=()=>{s||!c||(l(!0),window.setTimeout(()=>{a(g=>w.slice(0,g.length+4)),l(!1)},200))};return n.jsx(p,{w:"sm",children:n.jsx(i,{defaultOpen:!0,name:"infinite","aria-label":"Technology with more results",hasMore:c,loadingMore:s,onLoadMore:m,children:u(e)})})},parameters:{controls:{disable:!0}}},P={render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{defaultInputValue:"angular",defaultOpen:!0,name:"empty","aria-label":"Technology with no matches",children:u()})}),parameters:{controls:{disable:!0}}},N={render:function(){const[e,a]=h.useState("");return n.jsxs(p,{display:"grid",gap:"8",w:"sm",children:[n.jsx(i,{inputValue:e,onInputValueChange:a,name:"controlled-input","aria-label":"Controlled query",children:u()}),n.jsx(p,{color:"text.subtle",children:`Query: ${e||"empty"}`})]})},parameters:{controls:{disable:!0}}},$={render:function(){const[e,a]=h.useState(!1),[s,l]=h.useState(0),c=m=>{a(m),l(g=>g+1)};return n.jsxs(p,{display:"grid",gap:"8",w:"sm",children:[n.jsx(v,{onClick:()=>a(m=>!m),children:"Toggle suggestions"}),n.jsx(i,{open:e,onOpenChange:c,name:"controlled-open","aria-label":"Controlled suggestions",children:u()}),n.jsx(p,{color:"text.subtle",children:`Open changes: ${s}`})]})},play:async({canvasElement:r})=>{const e=d(r),a=e.getByRole("combobox");await o.click(a),await t(e.getByText("Open changes: 1")).toBeInTheDocument(),await o.keyboard("{Escape}"),await t(e.getByText("Open changes: 2")).toBeInTheDocument(),await t(a).toHaveAttribute("aria-expanded","false")},parameters:{controls:{disable:!0}}},z={name:"Ex: With FormField",render:()=>n.jsx(p,{w:"sm",children:n.jsx(Et,{label:"Primary technology",labelFor:"primary-technology",helpText:"Choose the technology this project depends on most.",children:n.jsx(i,{id:"primary-technology",name:"primaryTechnology",children:u()})})}),parameters:{controls:{disable:!0}}},K={name:"Ex: Custom Search Filter",render:function(){const[e,a]=h.useState(null),[s,l]=h.useState(!1);return n.jsx(p,{w:"md",children:n.jsx(Et,{label:"Technology",labelFor:"project-stack",helpText:"Type to search. Enter or blur keeps a contains search; arrow to a catalog row, then Enter or blur, for an exact pick. Custom values are single-select only.",children:n.jsx(i,{id:"project-stack",name:"projectStack",allowCustomValue:!0,value:e,isCustomValue:s,onValueChange:b(a,l),getCreateOptionLabel:c=>`Search for “${c}”`,placeholder:"Search or choose…",children:u(w)})})})},parameters:{controls:{disable:!0}}},W={name:"Ex: Keyboard Selection",render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{name:"keyboard","aria-label":"Keyboard selection",children:u()})}),play:async({canvasElement:r})=>{const e=d(r),a=e.getByRole("combobox");await o.click(a),await t(a).toHaveAttribute("aria-expanded","true"),await t(a).toHaveAttribute("aria-activedescendant"),await o.keyboard("{Enter}"),await t(a).toHaveValue(""),await t(e.getByRole("button",{name:"Remove React"})).toBeInTheDocument()},parameters:{controls:{disable:!0}}},U={name:"Ex: Keyboard Token Editing",render:()=>n.jsx(p,{w:"sm",children:n.jsx(i,{multiple:!0,defaultValue:["react","typescript"],name:"token-editing","aria-label":"Token editing",children:u()})}),play:async({canvasElement:r})=>{const e=d(r),a=e.getByRole("combobox"),s=e.getByRole("button",{name:"Remove TypeScript"});await o.click(a),await o.keyboard("{Backspace}"),await y(()=>t(s).toHaveFocus()),await t(s).toBeInTheDocument();let l=!0;const c=new MutationObserver(()=>{r.contains(r.ownerDocument.activeElement)||(l=!1)});c.observe(r,{childList:!0,subtree:!0});try{await o.keyboard("{Backspace}"),await y(()=>t(e.queryByRole("button",{name:"Remove TypeScript"})).not.toBeInTheDocument()),await y(()=>t(e.getByRole("button",{name:"Remove React"})).toHaveFocus())}finally{c.disconnect()}await t(l).toBe(!0),await d(document.body).findByRole("listbox")},parameters:{controls:{disable:!0}}},_={name:"Ex: Test Id Reaches The Listbox",render:()=>n.jsx(p,{w:"sm","data-testid":"filters",children:n.jsx(i,{"data-testid":"technology","aria-label":"Technology",children:u()})}),play:async({canvasElement:r})=>{const e=d(r),a=d(r.ownerDocument.body),s=e.getByTestId("technology"),l=e.getByRole("combobox");await t(s).not.toBe(l),await t(s).toContainElement(l),await t(l).not.toHaveAttribute("data-testid"),await t(l).toHaveAttribute("data-ds-part","trigger"),await t(s).not.toHaveAttribute("data-ds-part"),await o.click(l);const c=await a.findByRole("listbox");await t(s.contains(c)).toBe(!1);const m=c.closest("[data-ds-chain]");await t(m).toHaveAttribute("data-ds-chain","filters>technology"),await t(m==null?void 0:m.getAttribute("data-ds-chain")).not.toContain("trigger")},parameters:{controls:{disable:!0}}},Q={name:"Test: data-ds-component",render:()=>n.jsxs(p,{display:"flex",flexDirection:"column",gap:"8",w:"sm",children:[n.jsx(i,{"data-testid":"ds-default","aria-label":"Default technology",children:u()}),n.jsx(i,{"data-testid":"ds-override","data-ds-component":"TechnologyPicker","aria-label":"Overridden technology",children:u()})]}),play:async({canvasElement:r})=>{const e=d(r),a=d(r.ownerDocument.body),s=e.getByTestId("ds-default");await t(s).toHaveAttribute("data-ds-component","Autocomplete");const l=e.getByRole("combobox",{name:"Default technology"});await t(l).toHaveAttribute("data-ds-part","trigger"),await t(l).not.toHaveAttribute("data-ds-component");const c=e.getByTestId("ds-override");await t(c).toHaveAttribute("data-ds-component","TechnologyPicker"),await t(e.getByRole("combobox",{name:"Overridden technology"})).not.toHaveAttribute("data-ds-component"),await o.click(l);const m=await a.findByRole("listbox");await t(m).not.toHaveAttribute("data-ds-component","Autocomplete"),await t(m).not.toHaveAttribute("data-ds-component","TechnologyPicker")},parameters:{controls:{disable:!0}}},Yt=["Default","Filtering","Selected","Multiple","MultipleLongValues","LimitTags","Sizes","ValidationStates","Disabled","DisabledOptions","AllowCustomValue","ControlledCustomValueChip","HydratedCustomValueMatchingOption","CommitCustomValueOnBlur","BlurAppliesHighlightedOption","BlurAppliesHighlightedOptionEdges","ExplicitSelectionEndsArrowIntent","ScrollableListbox","Loading","InfiniteLoading","EmptyResults","ControlledInput","ControlledOpen","WithFormField","TechnologyAssignmentExample","KeyboardSelection","KeyboardTokenEditing","TestIdReachesPortaledListbox","DsComponentAttribute"];var G,J,X;x.parameters={...x.parameters,docs:{...(G=x.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: function DefaultRender(args) {
    const [value, setValue] = useState<string | null>(null);
    return <Box w="xs">
        <Autocomplete {...args} multiple={false} value={value} defaultValue={undefined} onValueChange={setValue} onChange={undefined} name="technology">
          {renderOptions()}
        </Autocomplete>
      </Box>;
  }
}`,...(X=(J=x.parameters)==null?void 0:J.docs)==null?void 0:X.source}}};var Z,ee,te;B.parameters={...B.parameters,docs:{...(Z=B.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(te=(ee=B.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,ae,oe;R.parameters={...R.parameters,docs:{...(ne=R.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(oe=(ae=R.parameters)==null?void 0:ae.docs)==null?void 0:oe.source}}};var re,se,le;f.parameters={...f.parameters,docs:{...(re=f.parameters)==null?void 0:re.docs,source:{originalSource:`{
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
}`,...(le=(se=f.parameters)==null?void 0:se.docs)==null?void 0:le.source}}};var ie,ce,ue;C.parameters={...C.parameters,docs:{...(ie=C.parameters)==null?void 0:ie.docs,source:{originalSource:`{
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
}`,...(ue=(ce=C.parameters)==null?void 0:ce.docs)==null?void 0:ue.source}}};var pe,de,me;A.parameters={...A.parameters,docs:{...(pe=A.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
}`,...(me=(de=A.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};var he,ye,be;T.parameters={...T.parameters,docs:{...(he=T.parameters)==null?void 0:he.docs,source:{originalSource:`{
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
}`,...(be=(ye=T.parameters)==null?void 0:ye.docs)==null?void 0:be.source}}};var ge,we,ve;V.parameters={...V.parameters,docs:{...(ge=V.parameters)==null?void 0:ge.docs,source:{originalSource:`{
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
}`,...(ve=(we=V.parameters)==null?void 0:we.docs)==null?void 0:ve.source}}};var xe,Be,Re;k.parameters={...k.parameters,docs:{...(xe=k.parameters)==null?void 0:xe.docs,source:{originalSource:`{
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
}`,...(Re=(Be=k.parameters)==null?void 0:Be.docs)==null?void 0:Re.source}}};var fe,Ce,Ae;E.parameters={...E.parameters,docs:{...(fe=E.parameters)==null?void 0:fe.docs,source:{originalSource:`{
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
}`,...(Ae=(Ce=E.parameters)==null?void 0:Ce.docs)==null?void 0:Ae.source}}};var Te,Ve,ke;S.parameters={...S.parameters,docs:{...(Te=S.parameters)==null?void 0:Te.docs,source:{originalSource:`{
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
}`,...(ke=(Ve=S.parameters)==null?void 0:Ve.docs)==null?void 0:ke.source}}};var Ee,Se,Oe;O.parameters={...O.parameters,docs:{...(Ee=O.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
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
}`,...(Oe=(Se=O.parameters)==null?void 0:Se.docs)==null?void 0:Oe.source}}};var He,De,Ie;H.parameters={...H.parameters,docs:{...(He=H.parameters)==null?void 0:He.docs,source:{originalSource:`{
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
}`,...(Ie=(De=H.parameters)==null?void 0:De.docs)==null?void 0:Ie.source}}};var je,Le,Fe;D.parameters={...D.parameters,docs:{...(je=D.parameters)==null?void 0:je.docs,source:{originalSource:`{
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
}`,...(Fe=(Le=D.parameters)==null?void 0:Le.docs)==null?void 0:Fe.source}}};var Me,qe,Pe;I.parameters={...I.parameters,docs:{...(Me=I.parameters)==null?void 0:Me.docs,source:{originalSource:`{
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
}`,...(Pe=(qe=I.parameters)==null?void 0:qe.docs)==null?void 0:Pe.source}}};var Ne,$e,ze;j.parameters={...j.parameters,docs:{...(Ne=j.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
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
}`,...(ze=($e=j.parameters)==null?void 0:$e.docs)==null?void 0:ze.source}}};var Ke,We,Ue;L.parameters={...L.parameters,docs:{...(Ke=L.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  name: 'Test: an explicit pick ends arrow-key intent, multiple',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  render: () => <Box w="sm" display="flex" flexDirection="column" gap="12">
      <Autocomplete multiple aria-label="Tools">
        {renderOptions()}
      </Autocomplete>
      <Button type="button">Next field</Button>
    </Box>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const tools = canvas.getByRole('combobox', {
      name: 'Tools'
    });

    // Arrow down, then click an option. The click is the explicit pick.
    await userEvent.click(tools);
    await userEvent.type(tools, 'vit');
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.click(await body.findByRole('option', {
      name: /vite build tooling/i
    }));
    await canvas.findByRole('button', {
      name: 'Remove Vite'
    });
    await waitFor(() => expect(tools).toHaveFocus());
    await expect(tools).toHaveValue('');
    // The popup stays open with the first option highlighted.
    await expect(tools).toHaveAttribute('aria-expanded', 'true');

    // Tab leaves the field. The arrow key was used up by the pick, so the
    // highlighted first option is not added as a second chip.
    await userEvent.tab();
    await waitFor(() => expect(tools).toHaveAttribute('aria-expanded', 'false'));
    await expect(canvas.getByRole('button', {
      name: 'Next field'
    })).toHaveFocus();
    await expect(canvas.getAllByRole('button', {
      name: /^Remove /
    })).toHaveLength(1);
    await expect(canvas.queryByRole('button', {
      name: 'Remove React'
    })).not.toBeInTheDocument();
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Ue=(We=L.parameters)==null?void 0:We.docs)==null?void 0:Ue.source}}};var _e,Qe,Ye;F.parameters={...F.parameters,docs:{...(_e=F.parameters)==null?void 0:_e.docs,source:{originalSource:`{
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
}`,...(Ye=(Qe=F.parameters)==null?void 0:Qe.docs)==null?void 0:Ye.source}}};var Ge,Je,Xe;M.parameters={...M.parameters,docs:{...(Ge=M.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  render: () => <Box w="sm">
      <Autocomplete loading defaultOpen name="loading" aria-label="Loading technologies" />
    </Box>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(Xe=(Je=M.parameters)==null?void 0:Je.docs)==null?void 0:Xe.source}}};var Ze,et,tt;q.parameters={...q.parameters,docs:{...(Ze=q.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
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
}`,...(tt=(et=q.parameters)==null?void 0:et.docs)==null?void 0:tt.source}}};var nt,at,ot;P.parameters={...P.parameters,docs:{...(nt=P.parameters)==null?void 0:nt.docs,source:{originalSource:`{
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
}`,...(ot=(at=P.parameters)==null?void 0:at.docs)==null?void 0:ot.source}}};var rt,st,lt;N.parameters={...N.parameters,docs:{...(rt=N.parameters)==null?void 0:rt.docs,source:{originalSource:`{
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
}`,...(lt=(st=N.parameters)==null?void 0:st.docs)==null?void 0:lt.source}}};var it,ct,ut;$.parameters={...$.parameters,docs:{...(it=$.parameters)==null?void 0:it.docs,source:{originalSource:`{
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
}`,...(ut=(ct=$.parameters)==null?void 0:ct.docs)==null?void 0:ut.source}}};var pt,dt,mt;z.parameters={...z.parameters,docs:{...(pt=z.parameters)==null?void 0:pt.docs,source:{originalSource:`{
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
}`,...(mt=(dt=z.parameters)==null?void 0:dt.docs)==null?void 0:mt.source}}};var ht,yt,bt;K.parameters={...K.parameters,docs:{...(ht=K.parameters)==null?void 0:ht.docs,source:{originalSource:`{
  name: 'Ex: Custom Search Filter',
  render: function TechnologyAssignmentExampleRender() {
    const [value, setValue] = useState<string | null>(null);
    const [isCustomValue, setIsCustomValue] = useState(false);
    return <Box w="md">
        <FormField label="Technology" labelFor="project-stack" helpText="Type to search. Enter or blur keeps a contains search; arrow to a catalog row, then Enter or blur, for an exact pick. Custom values are single-select only.">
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
}`,...(bt=(yt=K.parameters)==null?void 0:yt.docs)==null?void 0:bt.source}}};var gt,wt,vt;W.parameters={...W.parameters,docs:{...(gt=W.parameters)==null?void 0:gt.docs,source:{originalSource:`{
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
}`,...(vt=(wt=W.parameters)==null?void 0:wt.docs)==null?void 0:vt.source}}};var xt,Bt,Rt;U.parameters={...U.parameters,docs:{...(xt=U.parameters)==null?void 0:xt.docs,source:{originalSource:`{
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
}`,...(Rt=(Bt=U.parameters)==null?void 0:Bt.docs)==null?void 0:Rt.source}}};var ft,Ct,At;_.parameters={..._.parameters,docs:{...(ft=_.parameters)==null?void 0:ft.docs,source:{originalSource:`{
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
}`,...(At=(Ct=_.parameters)==null?void 0:Ct.docs)==null?void 0:At.source}}};var Tt,Vt,kt;Q.parameters={...Q.parameters,docs:{...(Tt=Q.parameters)==null?void 0:Tt.docs,source:{originalSource:`{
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
}`,...(kt=(Vt=Q.parameters)==null?void 0:Vt.docs)==null?void 0:kt.source}}};export{S as AllowCustomValue,I as BlurAppliesHighlightedOption,j as BlurAppliesHighlightedOptionEdges,D as CommitCustomValueOnBlur,O as ControlledCustomValueChip,N as ControlledInput,$ as ControlledOpen,x as Default,k as Disabled,E as DisabledOptions,Q as DsComponentAttribute,P as EmptyResults,L as ExplicitSelectionEndsArrowIntent,B as Filtering,H as HydratedCustomValueMatchingOption,q as InfiniteLoading,W as KeyboardSelection,U as KeyboardTokenEditing,A as LimitTags,M as Loading,f as Multiple,C as MultipleLongValues,F as ScrollableListbox,R as Selected,T as Sizes,K as TechnologyAssignmentExample,_ as TestIdReachesPortaledListbox,V as ValidationStates,z as WithFormField,Yt as __namedExportsOrder,Qt as default};
