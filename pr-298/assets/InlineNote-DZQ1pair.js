import{m as u,e as g,f as p,g as f,h,s as N,j as t,B as i,c as x,d as _,a as b,T as w}from"./iframe-DIiGt7YU.js";const r={tone:"info"},y=[],I=[["root","inlineNote__root"],["icon","inlineNote__icon"],["message","inlineNote__message"]],j=I.map(([e,n])=>[e,f(n,r,h(y,e))]),T=u((e={})=>Object.fromEntries(j.map(([n,s])=>[n,s.recipeFn(e)]))),a=["tone"],V=e=>({...r,...g(e)}),v=Object.assign(T,{__recipe__:!1,__name__:"inlineNote",raw:e=>e,classNameMap:{},variantKeys:a,variantMap:{tone:["info","success","warning","danger","neutral"]},splitVariantProps(e){return p(e,a)},getVariantProps:V}),A={info:"info",success:"success",warning:"warning",danger:"error",neutral:"info"},C={info:"icon.info",success:"icon.success",warning:"icon.warning",danger:"icon.danger",neutral:"icon.subtle"},P={info:"text.subtle",success:"text.success",warning:"text.warning",danger:"text.danger",neutral:"text.subtle"},R=e=>{const{tone:n="info",children:s,...c}=e,[l,d]=N(c),o=v({tone:n}),m=A[n];return t.jsxs(i,{..._("InlineNote"),className:x(o.root,l),...d,children:[t.jsx(i,{className:o.icon,children:t.jsx(b,{name:m,size:"16",fill:C[n],"aria-hidden":"true"})}),t.jsx(w,{textStyle:"body.xs",lineHeight:"tight",color:P[n],className:o.message,children:s})]})};R.__docgenInfo={description:`Attaches short guidance or a validation message to a single form field.

An inline note has no surface, title, actions, or dismiss control: it is the
smallest notification in the set and belongs directly beneath the control it
describes. Use \`Alert\` when the message concerns a whole section.

Reference it from the field with \`aria-describedby\` so the message reaches
screen readers on focus. It has no live-region role by default because
static field guidance would otherwise be announced both on mount and again
on field focus. Add an appropriate role when inserting a note dynamically.
\`tone="neutral"\` uses the info icon.

@example
\`\`\`tsx
<InlineNote id="email-note" tone="danger">Enter a valid email address.</InlineNote>
\`\`\``,methods:[],displayName:"InlineNote",props:{tone:{required:!1,tsType:{name:"AlertTone"},description:'@default "info"'},children:{required:!0,tsType:{name:"ReactNode"},description:"The note text."}}};export{R as I};
