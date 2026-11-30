import{p as M}from"./usePrintPage-CqpYad_S.js";import{p as x}from"./printFixtures-41zA-fyn.js";import{P as O}from"./PrintFixture-EKjjzBvd.js";import"./iframe-BoIljpmJ.js";import"./preload-helper-B6kYaje4.js";import"./PrintPreview-F_FvZe6g.js";import"./CodeBlock-BkfgTXTK.js";import"./IconButton-DTgGqT2U.js";import"./Spinner-dyuW1NN2.js";import"./FieldContext-BkQLN3L8.js";import"./useLocale-B8jURNj1.js";import"./dsPart-nnoJM9m6.js";import"./useControllableState-Bv_20i5N.js";const{expect:a,within:i}=__STORYBOOK_MODULE_TEST__,q={checkbox:"Unchecked","checkbox-checked":"Checked"},$=async e=>{var c;const t=`/Cetec-Design-System/pr-282/svgs/${e}.svg`,n=await fetch(t);if(!n.ok)throw new Error(`Could not load ${t}: HTTP ${n.status}`);const s=await n.text();return(c=/<path d="([^"]*)"/.exec(s))==null?void 0:c[1]},m=async(e,t)=>[...(await i(e).findByLabelText(t)).querySelectorAll("svg.cetec-checkbox__indicator")],h=async(e,t)=>{var n;await a(e).toBeDefined(),await a(e==null?void 0:e.dataset.icon).toBe(t),await a(e==null?void 0:e.getAttribute("role")).toBe("img"),await a(e==null?void 0:e.getAttribute("aria-label")).toBe(q[t]),await a((n=e==null?void 0:e.querySelector("path"))==null?void 0:n.getAttribute("d")).toBe(await $(t))},ne={title:"Print/Checkbox",component:O,parameters:{layout:"fullscreen",docs:{description:{component:'The print look of `Checkbox`, for the kit element `checkbox`. It prints a\nbox to tick by hand, or a box ticked from a yes/no field.\n\nThe Go print helper writes static markup with no input: the `checkbox`\nrecipe\'s `container`, one icon in the `indicator` slot, and the text in\nthe `label` slot. The icon is the design system `checkbox` icon for an\nempty box and `checkbox-checked` for a ticked one. Go inlines the icon\nSVG, because the PDF renderer may not load the icon sprite. The icon has\n`role="img"` and its state as the `aria-label`, "Checked" or "Unchecked",\nin the company language. Without it, a ticked box and an empty box read\nthe same to a screen reader.\n\nThe box is 10 pt, in paper ink. Thermal ink prints it solid black. The\nlabel carries the meaning, so the box never stands alone. Each story\nrenders one fixture from `src/recipes/checkbox.fixtures.json`, exactly as\nstored.'}}},tags:["autodocs"],args:{recipe:"checkbox",fixture:x("checkbox","empty-boxes"),paper:"letter",fit:"width",h:"md"},argTypes:{paper:{control:"inline-radio",options:["letter","a4","legal"]},fixture:{control:!1},size:{control:!1},footer:{control:!1}}},r={play:async({canvasElement:e})=>{const t=await m(e,"empty-boxes");await a(t).toHaveLength(3);for(const o of t)await h(o,"checkbox");const n=await i(e).findByLabelText("empty-boxes"),s=i(n);for(const o of["Rework","Use as is","Scrap"])await a(await s.findByText(o)).toBeVisible();const c=n.querySelector(".cetec-printGrid");await a(c).not.toBeNull();const G=getComputedStyle(c).gridTemplateColumns;await a(G.split(" ")).toHaveLength(3);const w=t.map(o=>o.getBoundingClientRect()),P=new Set(w.map(o=>Math.round(o.top))),D=new Set(w.map(o=>Math.round(o.left)));await a(P.size).toBe(1),await a(D.size).toBe(3);const b=getComputedStyle(t[0]);await a(parseFloat(b.width)).toBeCloseTo(21.33,1),await a(b.fill).toBe("rgb(41, 42, 46)")}},l={args:{fixture:x("checkbox","checked-field")},play:async({canvasElement:e})=>{const t=await m(e,"checked-field");await a(t).toHaveLength(1),await h(t[0],"checkbox-checked");const n=i(await i(e).findByLabelText("checked-field"));await a(await n.findByRole("img",{name:"Checked"})).toBe(t[0])}},p={args:{fixture:x("checkbox","empty-field")},play:async({canvasElement:e})=>{const t=await m(e,"empty-field");await a(t).toHaveLength(1),await h(t[0],"checkbox");const n=i(await i(e).findByLabelText("empty-field"));await a(await n.findByRole("img",{name:"Unchecked"})).toBe(t[0])}},d={args:{fixture:x("checkbox","thermal-ink"),size:M.label4x6,margins:.25,fit:"page",h:"3xl"},play:async({canvasElement:e})=>{const t=await m(e,"thermal-ink");await a(t).toHaveLength(2),await h(t[0],"checkbox-checked"),await h(t[1],"checkbox");for(const c of t)await a(getComputedStyle(c).fill).toBe("rgb(0, 0, 0)");const s=await i(await i(e).findByLabelText("thermal-ink")).findByText("First article");await a(getComputedStyle(s).color).toBe("rgb(0, 0, 0)")}},oe=["EmptyBoxes","CheckedField","EmptyField","ThermalInk"];var f,y,g,k,u;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const boxes = await findBoxes(canvasElement, 'empty-boxes');
    await expect(boxes).toHaveLength(3);
    for (const box of boxes) await expectIcon(box, 'checkbox');
    const preview = await within(canvasElement).findByLabelText('empty-boxes');
    const page = within(preview);
    for (const label of ['Rework', 'Use as is', 'Scrap']) {
      await expect(await page.findByText(label)).toBeVisible();
    }
    const grid = preview.querySelector('.cetec-printGrid');
    await expect(grid).not.toBeNull();
    const columns = getComputedStyle(grid as Element).gridTemplateColumns;
    await expect(columns.split(' ')).toHaveLength(3);
    // All three boxes share one row, each in its own column.
    const rects = boxes.map(box => box.getBoundingClientRect());
    const tops = new Set(rects.map(rect => Math.round(rect.top)));
    const lefts = new Set(rects.map(rect => Math.round(rect.left)));
    await expect(tops.size).toBe(1);
    await expect(lefts.size).toBe(3);
    const style = getComputedStyle(boxes[0] as Element);
    // paper.tickBox is 16 pt, which is 21.33 px at 96 px per inch. Layout
    // rounds it to a 64th of a pixel.
    await expect(parseFloat(style.width)).toBeCloseTo(21.33, 1);
    // paper.ink is neutral.100, #292A2E.
    await expect(style.fill).toBe('rgb(41, 42, 46)');
  }
}`,...(g=(y=r.parameters)==null?void 0:y.docs)==null?void 0:g.source},description:{story:"Fixture `empty-boxes`: three empty boxes to tick by hand, as on the\nInspection Label. They sit in a three-column `printGrid`, one box per cell.",...(u=(k=r.parameters)==null?void 0:k.docs)==null?void 0:u.description}}};var B,T,S,v,C;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    fixture: printFixture('checkbox', 'checked-field')
  },
  play: async ({
    canvasElement
  }) => {
    const boxes = await findBoxes(canvasElement, 'checked-field');
    await expect(boxes).toHaveLength(1);
    await expectIcon(boxes[0], 'checkbox-checked');
    const page = within(await within(canvasElement).findByLabelText('checked-field'));
    await expect(await page.findByRole('img', {
      name: 'Checked'
    })).toBe(boxes[0]);
  }
}`,...(S=(T=l.parameters)==null?void 0:T.docs)==null?void 0:S.source},description:{story:"Fixture `checked-field`: a box ticked from a yes/no field that is true.",...(C=(v=l.parameters)==null?void 0:v.docs)==null?void 0:C.description}}};var L,E,F,H,I;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    fixture: printFixture('checkbox', 'empty-field')
  },
  play: async ({
    canvasElement
  }) => {
    const boxes = await findBoxes(canvasElement, 'empty-field');
    await expect(boxes).toHaveLength(1);
    await expectIcon(boxes[0], 'checkbox');
    const page = within(await within(canvasElement).findByLabelText('empty-field'));
    await expect(await page.findByRole('img', {
      name: 'Unchecked'
    })).toBe(boxes[0]);
  }
}`,...(F=(E=p.parameters)==null?void 0:E.docs)==null?void 0:F.source},description:{story:"Fixture `empty-field`: an empty box from a yes/no field that is false.",...(I=(H=p.parameters)==null?void 0:H.docs)==null?void 0:I.description}}};var _,z,R,U,A;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    fixture: printFixture('checkbox', 'thermal-ink'),
    size: pageSizes.label4x6,
    margins: 0.25,
    fit: 'page',
    h: '3xl'
  },
  play: async ({
    canvasElement
  }) => {
    const boxes = await findBoxes(canvasElement, 'thermal-ink');
    await expect(boxes).toHaveLength(2);
    await expectIcon(boxes[0], 'checkbox-checked');
    await expectIcon(boxes[1], 'checkbox');
    for (const box of boxes) {
      await expect(getComputedStyle(box).fill).toBe('rgb(0, 0, 0)');
    }
    const page = within(await within(canvasElement).findByLabelText('thermal-ink'));
    const label = await page.findByText('First article');
    await expect(getComputedStyle(label).color).toBe('rgb(0, 0, 0)');
  }
}`,...(R=(z=d.parameters)==null?void 0:z.docs)==null?void 0:R.source},description:{story:"Fixture `thermal-ink`: a ticked and an empty box in thermal ink, on\n4 × 6 in label stock. Both icons print solid black.",...(A=(U=d.parameters)==null?void 0:U.docs)==null?void 0:A.description}}};export{l as CheckedField,r as EmptyBoxes,p as EmptyField,d as ThermalInk,oe as __namedExportsOrder,ne as default};
