import{j as i,V as S,G as P,X as C,B as j,k as p,r as g,ad as M}from"./iframe-D93w8cwp.js";import{C as w}from"./CodeBlock-B2nut4iN.js";import{P as R,a as A}from"./PrintPreview-B6YY_tNJ.js";import{u as G}from"./usePrintPage-Cpot9D4t.js";import{c as I,a as B}from"./PrintFixture-G2RMEhnD.js";const{expect:y,waitFor:k}=__STORYBOOK_MODULE_TEST__,f=(e,t)=>Math.abs(e-t)<=1,z=async(e,t)=>{const r=await k(()=>{const a=[...e.querySelectorAll("[data-canvas-page]")];if(a.length===0)throw new Error("No canvas page yet.");return a});for(const a of r)for(const s of t.slots){const l=a.querySelector(`[data-slot="${s.name}"]`),o=a.querySelector(`[data-overlay-slot="${s.name}"]`);await y(l,`slot ${s.name}`).not.toBeNull(),await y(o,`overlay ${s.name}`).not.toBeNull();const u=l.getBoundingClientRect(),h=o.getBoundingClientRect(),n=f(u.left,h.left)&&f(u.top,h.top)&&f(u.width,h.width)&&f(u.height,h.height);await y(n,`slot ${s.name} at ${JSON.stringify(u)}, overlay at ${JSON.stringify(h)}`).toBe(!0)}},U=async e=>{for(const t of e.slots)for(const r of[t.x,t.y,t.width,t.height])await y(Number.isInteger(r*64),`${t.name}: ${r}`).toBe(!0)},V=async e=>(await k(()=>{const t=e.querySelectorAll("[data-canvas-page]").length,r=e.querySelectorAll("[data-overlay-measured]").length;if(t===0||r!==t)throw new Error("The overlay has not measured the slots yet.")}),[...e.querySelectorAll("[data-overflowing]")].map(t=>t.getAttribute("data-overlay-slot")??"").sort()),O=e=>e.input,L=e=>e.rotate===90?{width:e.stock.height,height:e.stock.width}:{width:e.stock.width,height:e.stock.height},v=(e,t)=>t.rotate===90?{left:t.stock.width-e.y-e.height,top:e.x,width:e.height,height:e.width}:{left:e.x,top:e.y,width:e.width,height:e.height},W=e=>{const r=[...new DOMParser().parseFromString(e.html,"text/html").body.children];return r.length<=1?[e]:r.map(a=>({...e,html:a.outerHTML}))},_=e=>{const t=g.useRef(null),[r,a]=g.useState(()=>new Set),[s,l]=g.useState(!1);return g.useEffect(()=>{var n;const o=(n=t.current)==null?void 0:n.closest(`[${M}="PrintPage"]`);if(!o)return;let u=!0;const h=()=>{const m=new Set;for(const c of o.querySelectorAll("[data-slot]")){const d=c.firstElementChild;if(!(d instanceof HTMLElement))continue;const q=d.scrollWidth>d.clientWidth+1,x=d.scrollHeight>d.clientHeight+1;(q||x)&&m.add(c.dataset.slot??"")}u&&(a(m),l(!0))};return document.fonts.ready.then(h),()=>{u=!1}},[e]),{anchor:t,names:r,measured:s}},b=({layout:e})=>{const t=G(),{anchor:r,names:a,measured:s}=_(e),l=t.width/e.stock.width,o=n=>({left:n.left*l,top:n.top*l,width:n.width*l,height:n.height*l}),{width:u}=L(e),h=e.micrBand;return i.jsxs(p.div,{ref:r,"data-overlay-measured":s||void 0,position:"absolute",inset:"0",children:[h&&i.jsx(p.div,{"data-overlay-band":"",position:"absolute",bgColor:"orange.5",opacity:"0.8",style:o(v({x:0,y:h.top,width:u,height:h.height},e))}),(e.perforations??[]).map(n=>i.jsx(p.div,{"data-overlay-perforation":n,position:"absolute",borderTopWidth:"1",borderTopStyle:"dashed",borderTopColor:"neutral.40",style:o(v({x:0,y:n,width:u,height:0},e)),children:i.jsxs(p.span,{position:"absolute",right:"4",top:"2",px:"2",bg:"neutral.0",color:"neutral.70",fontFamily:"body",fontSize:"10",fontWeight:"bold",lineHeight:"none",children:["perforation ",n," in"]})},n)),e.slots.map(n=>{const m=(e.rotate+(n.rotate??0))/90%2===1,c=a.has(n.name),d=n.locked?"orange":c?"red":"blue";return i.jsx(p.div,{"data-overlay-slot":n.name,"data-overflowing":c||void 0,position:"absolute",outlineWidth:"1",outlineStyle:c?"solid":"dashed",outlineOffset:"-1",outlineColor:d==="orange"?"orange.50":d==="red"?"red.50":"blue.30",style:o(v(n,e)),children:i.jsx(p.span,{position:"absolute",top:m?void 0:"1",bottom:m?"1":void 0,right:n.micr?void 0:"2",left:n.micr?"2":void 0,px:"2",bg:"neutral.0",color:d==="orange"?"orange.60":d==="red"?"red.50":"blue.50",fontFamily:"body",fontSize:"10",fontWeight:"bold",lineHeight:"none",children:n.micr?"MICR (locked)":c?`${n.name} · too long`:n.name})},n.name)})]})},T=({fixture:e,showSlots:t=!0,h:r="3xl"})=>{const a=O(e),s=W(e);return i.jsx(j,{h:r,children:i.jsx(R,{fit:"page","aria-label":e.name,children:s.map((l,o)=>i.jsx(A,{size:a.stock,"data-canvas-page":o+1,overlay:t?i.jsx(b,{layout:a}):void 0,children:i.jsx(B,{fixture:l})},o))})})},H=({recipe:e,...t})=>{const{fixture:r}=t;return i.jsxs(S,{alignItems:"stretch",gap:"0",children:[i.jsx(T,{...t}),i.jsxs(P,{columns:{base:1,lg:3},gap:"16",px:"24",py:"16",children:[i.jsx(w,{title:`${e}/${r.name} input`,language:"json",code:JSON.stringify(r.input,null,2)}),i.jsx(C,{colSpan:{base:1,lg:2},children:i.jsx(w,{title:"HTML the Go helper writes",language:"html",wrap:!0,code:I(r)})})]})]})};b.__docgenInfo={description:'The slot editor\'s overlay: a dashed box and a name tag on each slot, the\nperforations, and the MICR clear band. A slot whose content does not fit\ngets a solid red box and "too long" in its tag. The overlay goes in the\n`overlay` of a `PrintPage` and reads the page size from `usePrintPage`, so\nit lines up with the slots Go writes at any preview scale. For stories\nonly.',methods:[],displayName:"CanvasSlotOverlay",props:{layout:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  /** \`check\` or \`label\`. */
  canvas: string;
  /** The stock, as the printer feeds it. */
  stock: PageSize;
  /** \`paper\` or \`thermal\`. */
  ink: string;
  /** Printer resolution in dots per inch, when the layout sets one. */
  dpi?: number;
  /** Turns the whole layout a quarter turn clockwise on the stock. */
  rotate: 0 | 90;
  /** The grid slot positions snap to. */
  grid: string;
  /** Perforation lines, as distances from the top of the layout. */
  perforations?: number[];
  /** The MICR clear band. Only the locked MICR slot prints in it. */
  micrBand?: { top: number; height: number };
  /** The list a label repeats over, or \`off\`. */
  repeat?: string;
  /** The items Go loops over when the label repeats. */
  items?: string[];
  /** The slots, in layout space. */
  slots: CanvasSlotInput[];
}`,signature:{properties:[{key:"canvas",value:{name:"string",required:!0},description:"`check` or `label`."},{key:"stock",value:{name:"signature",type:"object",raw:"{\n  /** Page width in `unit`. */\n  width: number;\n  /** Page height in `unit`. */\n  height: number;\n  /** Unit for `width`, `height`, and the page margins. */\n  unit: PageUnit;\n}",signature:{properties:[{key:"width",value:{name:"number",required:!0},description:"Page width in `unit`."},{key:"height",value:{name:"number",required:!0},description:"Page height in `unit`."},{key:"unit",value:{name:"union",raw:"'in' | 'mm' | 'pt'",elements:[{name:"literal",value:"'in'"},{name:"literal",value:"'mm'"},{name:"literal",value:"'pt'"}],required:!0},description:"Unit for `width`, `height`, and the page margins."}]},required:!0},description:"The stock, as the printer feeds it."},{key:"ink",value:{name:"string",required:!0},description:"`paper` or `thermal`."},{key:"dpi",value:{name:"number",required:!1},description:"Printer resolution in dots per inch, when the layout sets one."},{key:"rotate",value:{name:"union",raw:"0 | 90",elements:[{name:"literal",value:"0"},{name:"literal",value:"90"}],required:!0},description:"Turns the whole layout a quarter turn clockwise on the stock."},{key:"grid",value:{name:"string",required:!0},description:"The grid slot positions snap to."},{key:"perforations",value:{name:"Array",elements:[{name:"number"}],raw:"number[]",required:!1},description:"Perforation lines, as distances from the top of the layout."},{key:"micrBand",value:{name:"signature",type:"object",raw:"{ top: number; height: number }",signature:{properties:[{key:"top",value:{name:"number",required:!0}},{key:"height",value:{name:"number",required:!0}}]},required:!1},description:"The MICR clear band. Only the locked MICR slot prints in it."},{key:"repeat",value:{name:"string",required:!1},description:"The list a label repeats over, or `off`."},{key:"items",value:{name:"Array",elements:[{name:"string"}],raw:"string[]",required:!1},description:"The items Go loops over when the label repeats."},{key:"slots",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  /** The slot name. Go writes it as \`data-slot\`. */
  name: string;
  /** Left edge in layout space, in the stock unit. */
  x: number;
  /** Top edge in layout space, in the stock unit. */
  y: number;
  /** Width in the stock unit. */
  width: number;
  /** Height in the stock unit. */
  height: number;
  /** Turns the slot content a quarter turn clockwise. */
  rotate?: 0 | 90;
  /** Draws a rule along the top edge. */
  rule?: boolean;
  /** The MICR line on a check face. */
  micr?: boolean;
  /** The author cannot move or change the slot. */
  locked?: boolean;
  /** The kit elements the slot holds, by name or as element inputs. */
  holds?: (string | Record<string, unknown>)[];
}`,signature:{properties:[{key:"name",value:{name:"string",required:!0},description:"The slot name. Go writes it as `data-slot`."},{key:"x",value:{name:"number",required:!0},description:"Left edge in layout space, in the stock unit."},{key:"y",value:{name:"number",required:!0},description:"Top edge in layout space, in the stock unit."},{key:"width",value:{name:"number",required:!0},description:"Width in the stock unit."},{key:"height",value:{name:"number",required:!0},description:"Height in the stock unit."},{key:"rotate",value:{name:"union",raw:"0 | 90",elements:[{name:"literal",value:"0"},{name:"literal",value:"90"}],required:!1},description:"Turns the slot content a quarter turn clockwise."},{key:"rule",value:{name:"boolean",required:!1},description:"Draws a rule along the top edge."},{key:"micr",value:{name:"boolean",required:!1},description:"The MICR line on a check face."},{key:"locked",value:{name:"boolean",required:!1},description:"The author cannot move or change the slot."},{key:"holds",value:{name:"Array",elements:[{name:"unknown"}],raw:"(string | Record<string, unknown>)[]",required:!1},description:"The kit elements the slot holds, by name or as element inputs."}]}}],raw:"CanvasSlotInput[]",required:!0},description:"The slots, in layout space."}]}},description:"The layout the slots come from."}}};T.__docgenInfo={description:`A canvas fixture in a print preview, one page per canvas. Each page is the
stock size with no margins, because the canvas fills the stock. For
stories only.`,methods:[],displayName:"PrintCanvasFixtureView",props:{fixture:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  /** A short name, unique in its file, such as \`thermal-ink\`. */
  name: string;
  /** What the fixture shows. */
  description: string;
  /** The kit element input, as the template gives it to the Go helper. */
  input: Record<string, unknown>;
  /**
   * Classes on the \`<html>\` element. Leave unset for \`cetec-printDoc\` alone.
   */
  root?: string[];
  /** The HTML the Go helper writes inside \`<body>\`. */
  html: string;
}`,signature:{properties:[{key:"name",value:{name:"string",required:!0},description:"A short name, unique in its file, such as `thermal-ink`."},{key:"description",value:{name:"string",required:!0},description:"What the fixture shows."},{key:"input",value:{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>",required:!0},description:"The kit element input, as the template gives it to the Go helper."},{key:"root",value:{name:"Array",elements:[{name:"string"}],raw:"string[]",required:!1},description:"Classes on the `<html>` element. Leave unset for `cetec-printDoc` alone."},{key:"html",value:{name:"string",required:!0},description:"The HTML the Go helper writes inside `<body>`."}]}},description:"The canvas fixture to render. Its input is the canvas layout."},showSlots:{required:!1,tsType:{name:"boolean"},description:"@default true",defaultValue:{value:"true",computed:!1}},h:{required:!1,tsType:{name:"BoxProps['h']",raw:"BoxProps['h']"},description:'@default "3xl"',defaultValue:{value:"'3xl'",computed:!1}}}};H.__docgenInfo={description:`A canvas fixture as a spec: its pages, then the layout input and the
document the Go print helper writes for it. For stories only.`,methods:[],displayName:"PrintCanvasFixtureSpec",props:{fixture:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  /** A short name, unique in its file, such as \`thermal-ink\`. */
  name: string;
  /** What the fixture shows. */
  description: string;
  /** The kit element input, as the template gives it to the Go helper. */
  input: Record<string, unknown>;
  /**
   * Classes on the \`<html>\` element. Leave unset for \`cetec-printDoc\` alone.
   */
  root?: string[];
  /** The HTML the Go helper writes inside \`<body>\`. */
  html: string;
}`,signature:{properties:[{key:"name",value:{name:"string",required:!0},description:"A short name, unique in its file, such as `thermal-ink`."},{key:"description",value:{name:"string",required:!0},description:"What the fixture shows."},{key:"input",value:{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>",required:!0},description:"The kit element input, as the template gives it to the Go helper."},{key:"root",value:{name:"Array",elements:[{name:"string"}],raw:"string[]",required:!1},description:"Classes on the `<html>` element. Leave unset for `cetec-printDoc` alone."},{key:"html",value:{name:"string",required:!0},description:"The HTML the Go helper writes inside `<body>`."}]}},description:"The canvas fixture to render. Its input is the canvas layout."},showSlots:{required:!1,tsType:{name:"boolean"},description:"@default true"},h:{required:!1,tsType:{name:"BoxProps['h']",raw:"BoxProps['h']"},description:'@default "3xl"'},recipe:{required:!0,tsType:{name:"string"},description:"The print recipe the fixture belongs to."}}};export{H as P,z as a,O as c,U as e,V as f};
