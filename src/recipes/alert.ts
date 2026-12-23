import { defineSlotRecipe } from '@pandacss/dev';

import { globalBaseStyles } from '~/styles/utilities';

const alertBase = {
  root: {
    ...globalBaseStyles,
    display: 'flex',
    alignItems: 'flex-start',
    gap: '4',
    w: 'full',
    p: '8',
    borderRadius: '4',
    border: 'default',
  },
  icon: {
    display: 'flex',
    alignItems: 'center',
    flex: 'none',
    minH: '20',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4',
    flex: '1',
    minW: '0',
  },
  title: {
    maxW: 'full',
    // Center the 18px title line on the 20px icon.
    pt: '1',
  },
  message: {
    maxW: 'full',
    // Center the first 18px text line on the 20px icon.
    _first: { pt: '1' },
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '8',
  },
  dismiss: {
    flex: 'none',
    // Pull the 24px button back to the 20px icon row so it adds no height.
    m: '-2',
  },
};

const alertVariants = {
  /**
   * Semantic tone. Drives surface and border tokens; the component maps the
   * same tone to text/icon color tokens and to the tone icon.
   */
  tone: {
    info: {
      root: { bg: 'bg.info.subtle', border: 'info' },
    },
    success: {
      root: { bg: 'bg.success.subtle', border: 'success' },
    },
    warning: {
      root: { bg: 'bg.warning.subtle', border: 'warning' },
    },
    danger: {
      root: { bg: 'bg.danger.subtle', border: 'danger' },
    },
    neutral: {
      root: { bg: 'bg.neutral', border: 'default' },
    },
  },
};

export const alertRecipe = defineSlotRecipe({
  className: 'alert',
  jsx: ['Alert'],
  slots: ['root', 'icon', 'content', 'title', 'message', 'actions', 'dismiss'],
  base: alertBase,
  variants: alertVariants,
  defaultVariants: {
    tone: 'info',
  },
});
