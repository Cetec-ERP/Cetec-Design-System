import { defineConfig } from '@pandacss/dev';

import { cetecPreset } from './src/cetec-preset';
import { printRecipeNames } from './src/print/printRecipes';
import * as regularRecipes from './src/recipes/recipes-regular';
import * as slotRecipes from './src/recipes/recipes-slot';

import type { RecipeRule } from '@pandacss/types';

// Control whether the staticCss is included or not
// because it's not needed for production and
// generates a ton of CSS
const isStatic = process.env.PANDA_STATIC === 'true';

const recipeNames = [
  ...Object.keys(regularRecipes),
  ...Object.keys(slotRecipes),
].map((key) => key.replace(/Recipe$/, ''));

const recipeOverrides: Record<string, RecipeRule[]> = {
  codeBlock: [{ actionGutter: ['*'], collapsed: ['*'], lineNumbers: ['*'] }],
  avatar: [
    { size: ['*'], responsive: true },
    { shape: ['*'] },
    { stacked: ['*'] },
  ],
  badge: [
    {
      size: ['*'],
      responsive: true,
    },
    {
      standalone: ['*'],
      dot: ['*'],
      variant: ['*'],
    },
  ],
  button: [
    {
      size: ['*'],
      variant: ['*'],
      before: ['*'],
      after: ['*'],
      responsive: true,
    },
  ],
  calendar: [{ type: ['*'] }],
  gantt: [
    {
      draft: ['*'],
      emphasis: ['*'],
      rowSelected: ['*'],
      rangeKind: ['*'],
      loadLevel: ['*'],
      markerTone: ['*'],
      markerVariant: ['*'],
      ghostInvalid: ['*'],
      hourTicks: ['*'],
    },
  ],
  ganttBar: [
    {
      tone: ['*'],
      variant: ['*'],
      locked: ['*'],
      selected: ['*'],
      dimmed: ['*'],
      interaction: ['*'],
    },
  ],
  card: [{ size: ['*'], variant: ['*'], responsive: true }],
  chip: [{ size: ['*'], before: ['*'], after: ['*'], responsive: true }],
  chipGroup: [{ size: ['*'], responsive: true }],
  divider: [{ size: ['*'], responsive: true }],
  formField: [{ size: ['*'], layout: ['*'], responsive: true }],
  icon: [{ size: ['*'], responsive: true }],
  iconButton: [{ size: ['*'], variant: ['*'], responsive: true }],
  list: [{ density: ['*'], responsive: true }],
  listItem: [{ density: ['*'], responsive: true }, { selected: ['*'] }],
  listItemGroup: [{ density: ['*'], responsive: true }],
  menu: [{ density: ['*'], responsive: true }, { layer: ['*'] }],
  segmentedFields: [
    {
      size: ['*'],
      field: ['*'],
      range: ['*'],
      before: ['*'],
      after: ['*'],
      responsive: true,
    },
  ],
  segmentedInputs: [{ size: ['*'], bare: ['*'], responsive: true }],
  spinner: [{ size: ['*'], responsive: true }],
  splitButton: [{ size: ['*'], variant: ['*'], responsive: true }],
  skeleton: [
    {
      variant: ['*'],
      animation: ['*'],
      hasChildren: ['*'],
      fitContent: ['*'],
      heightAuto: ['*'],
    },
  ],
  autocomplete: [{ size: ['*'], responsive: true }, { layer: ['*'] }],
  filterMenu: [{ layer: ['*'] }],
  popover: [{ layer: ['*'] }],
  tag: [
    { size: ['*'], responsive: true },
    { variant: ['*'], hue: ['*'] },
  ],
  textarea: [{ size: ['*'], responsive: true }],
  keyFact: [{ layout: ['*'], responsive: true }, { editing: ['*'] }],
  textInput: [{ size: ['*'], before: ['*'], after: ['*'], responsive: true }],
  tooltip: [{ size: ['*'], responsive: true }],
};

// Print recipes ship every variant, always. Fixture HTML is a string, so
// Panda cannot extract its classes, and the Go print helper writes them.
// An app recipe in the print kit keeps its override rules, such as
// responsive sizes, next to the print rule.
const printStaticCss: Record<string, RecipeRule[]> = Object.fromEntries(
  printRecipeNames.map((name) => [
    name,
    ['*', ...(recipeOverrides[name] ?? [])] as unknown as RecipeRule[],
  ]),
);

const staticCssRecipes: Record<string, RecipeRule[]> = Object.fromEntries(
  recipeNames.map((name) => [name, ['*'] as unknown as RecipeRule[]]),
);

const staticCssCss = [
  {
    properties: {
      background: ['*'],
      color: ['*'],
      border: ['*'],
      fill: ['*'],
      boxShadow: ['*'],
      width: ['*'],
      height: ['*'],
      minWidth: ['*'],
      minHeight: ['*'],
      maxWidth: ['*'],
      maxHeight: ['*'],
      borderRadius: ['*'],
      textStyle: ['*'],
      fontFamily: ['*'],
      fontSize: ['*'],
      fontWeight: ['*'],
      lineHeight: ['*'],
      letterSpacing: ['*'],
    },
    conditions: ['light', 'dark'],
  },
];

export default defineConfig({
  eject: true,
  gitignore: true,
  jsxFramework: 'react',
  jsxStyleProps: 'all',
  jsxFactory: 'styled',
  preflight: false, // do not add Panda's default reset styles
  strictTokens: true,

  presets: [cetecPreset],

  include: [
    './src/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}',
    './src/components/**/*.stories.{js,jsx,mjs,ts,tsx}',
    './src/storybook/**/*.{js,jsx,mjs,ts,tsx,mdx}',
  ],

  exclude: [],

  prefix: 'cetec',
  importMap: '@styled-system',
  outdir: 'src/styled-system',

  staticCss: {
    css: isStatic ? staticCssCss : undefined,
    recipes: {
      ...(isStatic ? staticCssRecipes : {}),
      // below is static CSS we always want
      ...recipeOverrides,
      ...printStaticCss,
    },
  },
});
