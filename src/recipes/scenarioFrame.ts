import { defineSlotRecipe } from '@pandacss/dev';

// Border width never changes, only its color, so turning a scenario on does not
// shift content. No overflow clip, so popovers and sticky headers still work.
export const scenarioFrameRecipe = defineSlotRecipe({
  className: 'scenarioFrame',
  jsx: ['ScenarioFrame'],
  slots: ['root', 'body'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      borderWidth: '4',
      borderStyle: 'solid',
      borderColor: 'transparent',
      borderRadius: '8',
    },
    body: { display: 'flex', flexDirection: 'column', gap: '16' },
  },
  variants: {
    active: {
      true: { root: { borderColor: 'border.warning' } },
      false: {},
    },
  },
  defaultVariants: { active: false },
});
