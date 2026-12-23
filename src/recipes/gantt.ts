import { defineSlotRecipe } from '@pandacss/dev';

import { globalBaseStyles } from '~/styles/utilities';

// Bars, ranges and markers sit at pixel positions from the scale, set inline.
// Only color, type and borders come from here.
const focusRing = {
  outlineWidth: '2',
  outlineStyle: 'solid',
  outlineColor: 'border.focused',
  outlineOffset: '1',
};

const ganttBase = {
  root: {
    ...globalBaseStyles,
    display: 'flex',
    flexDirection: 'column',
    gap: '8',
    minW: '0',
  },
  status: { display: 'contents' },
  frame: {
    position: 'relative',
    borderWidth: '1',
    borderStyle: 'solid',
    borderColor: 'border',
    borderRadius: '4',
    bg: 'surface',
    overflow: 'auto',
  },
  // Every row shares the content width, so bands span the scroll area.
  content: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    width: 'max',
    minWidth: 'full',
  },
  // Day lines under the rows, and markers over them.
  underlay: {
    position: 'absolute',
    inset: '0',
    display: 'flex',
    pointerEvents: 'none',
  },
  overlay: {
    position: 'absolute',
    inset: '0',
    display: 'flex',
    pointerEvents: 'none',
  },
  defs: { position: 'absolute', width: '0', height: '0', overflow: 'hidden' },
  spacer: { width: '232', flexShrink: '0' },
  layer: { position: 'relative', flexShrink: '0' },
  gridLine: {
    position: 'absolute',
    top: '0',
    bottom: '0',
    width: '1',
    bg: 'border',
  },
  header: {
    position: 'sticky',
    top: '0',
    zIndex: 'raised',
    display: 'flex',
    bg: 'surface.sunken',
    borderBottomWidth: '1',
    borderBottomStyle: 'solid',
    borderColor: 'border',
  },
  corner: {
    position: 'sticky',
    left: '0',
    zIndex: 'raised',
    width: '232',
    flexShrink: '0',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    px: '12',
    py: '4',
    bg: 'surface.sunken',
    borderRightWidth: '1',
    borderRightStyle: 'solid',
    borderColor: 'border',
    textStyle: 'body.xs',
    color: 'text.subtle',
  },
  axis: { position: 'relative', flexShrink: '0', height: '48' },
  dayLabel: {
    position: 'absolute',
    top: '4',
    px: '6',
    textStyle: 'body.xs',
    color: 'text.subtle',
    whiteSpace: 'nowrap',
  },
  hourTick: {
    position: 'absolute',
    bottom: '0',
    height: '6',
    width: '1',
    bg: 'border',
  },
  hourLabel: {
    position: 'absolute',
    bottom: '6',
    px: '2',
    textStyle: 'body.xs',
    color: 'text.subtlest',
    whiteSpace: 'nowrap',
  },
  markerLabel: {
    position: 'absolute',
    top: '24',
    px: '4',
    textStyle: 'body.xs',
    fontWeight: 'medium',
    whiteSpace: 'nowrap',
    color: 'text.subtle',
  },
  group: { display: 'flex', flexDirection: 'column' },
  groupBand: {
    bg: 'surface',
    borderBottomWidth: '1',
    borderBottomStyle: 'solid',
    borderColor: 'border',
  },
  // Pinned on the left while the days scroll.
  groupLabel: {
    position: 'sticky',
    left: '0',
    width: 'max',
    display: 'flex',
    alignItems: 'center',
    gap: '8',
    px: '12',
    py: '4',
    textStyle: 'body.xs',
    color: 'text.subtle',
  },
  groupDescription: { textStyle: 'body.xs', color: 'text.subtlest' },
  row: {
    display: 'flex',
    borderBottomWidth: '1',
    borderBottomStyle: 'solid',
    borderColor: 'border',
  },
  label: {
    position: 'sticky',
    left: '0',
    zIndex: 'raised',
    width: '232',
    flexShrink: '0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8',
    px: '12',
    bg: 'surface',
    borderRightWidth: '1',
    borderRightStyle: 'solid',
    borderColor: 'border',
  },
  labelText: { minW: '0', display: 'flex', flexDirection: 'column' },
  labelName: {
    textStyle: 'body.sm',
    color: 'text',
    truncate: true,
    borderRadius: '2',
    _focusVisible: focusRing,
  },
  labelMeta: { textStyle: 'body.xs', color: 'text.subtlest', truncate: true },
  labelActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '4',
    flexShrink: '0',
  },
  lane: { position: 'relative', flexShrink: '0' },
  load: { position: 'absolute', top: '0', height: '6', bg: 'transparent' },
  range: {
    position: 'absolute',
    top: '0',
    bottom: '0',
    overflow: 'hidden',
    bg: 'bg.disabled',
  },
  rangeHatch: {
    position: 'absolute',
    inset: '0',
    width: 'full',
    height: 'full',
  },
  hatchStroke: { fill: 'border.bold', opacity: '0.2' },
  rangeText: {
    position: 'absolute',
    left: '4',
    bottom: '4',
    textStyle: 'body.xs',
    fontWeight: 'medium',
    color: 'text',
    whiteSpace: 'nowrap',
  },
  marker: {
    position: 'absolute',
    top: '0',
    bottom: '0',
    pointerEvents: 'none',
  },
  ghost: {
    position: 'absolute',
    borderRadius: '3',
    borderWidth: '2',
    borderStyle: 'dashed',
    borderColor: 'border.selected',
    bg: 'bg.selected',
    pointerEvents: 'none',
  },
};

const ganttVariants = {
  /** Draft (a scenario that is not applied): a warning border around the frame. */
  draft: {
    true: { frame: { borderWidth: '2', borderColor: 'border.warning' } },
    false: {},
  },
  /** Band weight. `strong` reads at a glance, such as a pool of interchangeable rows. */
  emphasis: {
    default: {},
    subtle: {
      groupBand: { bg: 'surface.sunken' },
      groupLabel: { color: 'text', fontWeight: 'medium' },
    },
    strong: {
      groupBand: {
        bg: 'bg.neutral',
        borderTopWidth: '1',
        borderTopStyle: 'solid',
        borderTopColor: 'border.bold',
      },
      groupLabel: { color: 'text', fontWeight: 'bold' },
    },
  },
  rowSelected: {
    true: { label: { bg: 'bg.selected' }, labelName: { fontWeight: 'medium' } },
    false: {},
  },
  /** Time a row cannot work. `down` and `unavailable` are darker than `offShift`. */
  rangeKind: {
    offShift: {},
    down: { range: { bg: 'bg.warning' } },
    unavailable: { range: { bg: 'bg.warning' } },
  },
  loadLevel: {
    none: {},
    ok: { load: { bg: 'bg.success' } },
    high: { load: { bg: 'bg.warning' } },
    full: { load: { bg: 'bg.danger' } },
  },
  markerTone: {
    neutral: {
      marker: { borderColor: 'border.bold', bg: 'border.bold' },
      markerLabel: { color: 'text.subtle' },
    },
    warning: {
      marker: { borderColor: 'border.warning', bg: 'border.warning' },
      markerLabel: { color: 'text.warning' },
    },
    danger: {
      marker: { borderColor: 'border.danger', bg: 'border.danger' },
      markerLabel: { color: 'text.danger' },
    },
    info: {
      marker: { borderColor: 'border.info', bg: 'border.info' },
      markerLabel: { color: 'text.info' },
    },
  },
  /** `line` is dashed and thin; `tick` is a solid bar, such as a ship date. */
  markerVariant: {
    line: {
      marker: {
        width: '0',
        bg: 'transparent',
        borderLeftWidth: '2',
        borderLeftStyle: 'dashed',
      },
    },
    tick: { marker: { width: '3', top: '2', bottom: '2', borderRadius: '1' } },
  },
  /** A taller axis with a row of hour labels. */
  hourTicks: {
    true: { axis: { height: '64' } },
    false: {},
  },
  ghostInvalid: {
    true: { ghost: { bg: 'bg.danger.subtle', borderColor: 'border.danger' } },
    false: {},
  },
};

export const ganttRecipe = defineSlotRecipe({
  className: 'gantt',
  jsx: [
    'Gantt',
    'GanttGroup',
    'GanttRow',
    'GanttRange',
    'GanttLoad',
    'GanttMarker',
  ],
  slots: Object.keys(ganttBase) as (keyof typeof ganttBase)[],
  base: ganttBase,
  variants: ganttVariants,
  defaultVariants: {
    draft: false,
    emphasis: 'default',
    rowSelected: false,
    rangeKind: 'offShift',
    loadLevel: 'none',
    markerTone: 'neutral',
    markerVariant: 'line',
    ghostInvalid: false,
    hourTicks: false,
  },
});
