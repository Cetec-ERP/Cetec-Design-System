import { defineRecipe } from '@pandacss/dev';

// Fill alone carries status, so the lock edge and the selection outline are
// the only lines on a bar. Variants use border longhands so they combine.
export const ganttBarRecipe = defineRecipe({
  className: 'ganttBar',
  jsx: ['GanttBar'],
  base: {
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '2',
    m: '0',
    px: '4',
    py: '0',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    fontFamily: 'body',
    textStyle: 'body.xs',
    textAlign: 'start',
    color: 'text',
    bg: 'transparent',
    borderWidth: '0',
    borderStyle: 'solid',
    borderColor: 'transparent',
    borderRadius: '3',
    cursor: 'pointer',
    userSelect: 'none',
    touchAction: 'none',
    transitionProperty: 'opacity',
    transitionDuration: 'fast',
    _motionReduce: { transitionDuration: '0' },
    _focusVisible: {
      outlineWidth: '2',
      outlineStyle: 'solid',
      outlineColor: 'border.focused',
      outlineOffset: '1',
    },
    '& svg': { flexShrink: '0', color: 'icon.subtle' },
  },
  variants: {
    /** Fill. Semantic tones first, then hues for categories such as work areas. */
    tone: {
      none: {},
      default: {
        bg: {
          base: 'bg.accent.blue.subtlest',
          _dark: 'bg.accent.blue.subtle',
        },
      },
      success: { bg: 'bg.success.subtle' },
      warning: {
        bg: {
          base: 'bg.accent.orange.subtlest',
          _dark: 'bg.accent.orange.subtle',
        },
      },
      danger: { bg: 'bg.danger.subtle' },
      critical: { bg: 'bg.accent.red.subtle' },
      neutral: {
        bg: {
          base: 'bg.accent.neutral.subtlest',
          _dark: 'bg.accent.neutral.subtle',
        },
        color: 'text.subtle',
      },
      muted: { bg: 'bg.neutral', color: 'text.subtle' },
      blue: { bg: 'bg.accent.blue.subtle' },
      violet: {
        bg: {
          base: 'bg.accent.violet.subtlest',
          _dark: 'bg.accent.violet.subtle',
        },
      },
      tan: {
        bg: {
          base: 'bg.accent.tan.subtlest',
          _dark: 'bg.accent.tan.subtle',
        },
      },
      pink: {
        bg: {
          base: 'bg.accent.pink.subtlest',
          _dark: 'bg.accent.pink.subtle',
        },
      },
      grass: {
        bg: {
          base: 'bg.accent.grass.subtlest',
          _dark: 'bg.accent.grass.subtle',
        },
      },
      cyan: {
        bg: {
          base: 'bg.accent.cyan.subtlest',
          _dark: 'bg.accent.cyan.subtle',
        },
      },
      yellow: {
        bg: {
          base: 'bg.accent.yellow.subtlest',
          _dark: 'bg.accent.yellow.subtle',
        },
        color: 'text.subtle',
      },
    },
    /**
     * `solid` is booked work. `outline` is reserved time, such as a hold.
     * `baseline` is where a bar was before a change. `wait` is calendar time
     * that uses no capacity, such as curing.
     */
    variant: {
      solid: {},
      outline: {
        borderWidth: '1',
        borderStyle: 'dashed',
        borderColor: 'border.bold',
      },
      baseline: {
        borderWidth: '1',
        borderStyle: 'dashed',
        borderColor: 'border.bold',
        color: 'text.subtle',
      },
      wait: {
        borderWidth: '1',
        borderStyle: 'dashed',
        borderColor: 'border.warning',
        color: 'text.subtle',
      },
    },
    locked: {
      true: {
        borderLeftWidth: '4',
        borderLeftStyle: 'solid',
        borderLeftColor: 'border.bold',
        pl: '2',
      },
      false: {},
    },
    selected: {
      true: {
        outlineWidth: '2',
        outlineStyle: 'solid',
        outlineColor: 'border.selected',
        outlineOffset: '0',
        fontWeight: 'medium',
      },
      false: {},
    },
    dimmed: {
      true: { opacity: '0.25' },
      false: {},
    },
    /** Pointer feedback: `grab` can be dragged, `blocked` says it will not move. */
    interaction: {
      click: {},
      grab: { cursor: 'grab', _active: { cursor: 'grabbing' } },
      blocked: { cursor: 'not-allowed' },
      none: { cursor: 'default' },
    },
  },
  defaultVariants: {
    tone: 'default',
    variant: 'solid',
    locked: false,
    selected: false,
    dimmed: false,
    interaction: 'click',
  },
});
