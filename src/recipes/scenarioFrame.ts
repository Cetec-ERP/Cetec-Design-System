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
      // data-active, not a variant: a runtime boolean is never extracted.
      '&[data-active=true]': { borderColor: 'border.warning' },
    },
    body: { display: 'flex', flexDirection: 'column', gap: '16' },
  },
});
