import {
  createContext,
  useContext,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';

import type { GanttScale } from './ganttScale';

/** A proposed bar move from a drag or a Shift+Arrow nudge. */
export type GanttMove = {
  /** The moved bar's `id`. */
  barId: string;
  /** The row the bar is in now. */
  fromRowId: string;
  /** The row it would move to. Same as `fromRowId` for a nudge. */
  rowId: string;
  /** New start. */
  start: Date;
  /** New end. The bar keeps its working-time length. */
  end: Date;
  /** How the move was made. */
  via: 'pointer' | 'keyboard';
};

/** Bar data the root needs to start a move. */
export type GanttBarRef = {
  id: string;
  rowId: string;
  name: string;
  start: Date;
  end: Date;
  /** Why this bar cannot move, or null when it can. */
  blocked: string | null;
};

export type GanttDropTarget = {
  rowId: string;
  start: Date;
  end: Date;
  valid: boolean;
};

type GanttClasses = Record<string, string>;

export type GanttContextValue = {
  scale: GanttScale;
  classes: GanttClasses;
  locale: string;
  hatchId: string;
  overlayEl: HTMLElement | null;
  axisEl: HTMLElement | null;
  readOnlyReason: string | null;
  canMove: boolean;
  dropTarget: GanttDropTarget | null;
  draggingBarId: string | null;
  onBarPointerDown: (
    event: PointerEvent<HTMLElement>,
    bar: GanttBarRef,
  ) => void;
  onBarPointerMove: (event: PointerEvent<HTMLElement>) => void;
  onBarPointerUp: (event: PointerEvent<HTMLElement>) => void;
  onBarPointerCancel: () => void;
  onBarKeyDown: (event: KeyboardEvent<HTMLElement>, bar: GanttBarRef) => void;
  /** True right after a drag, when the browser still fires a click. */
  clickSuppressed: () => boolean;
};

export const GanttContext = createContext<GanttContextValue | null>(null);

export const useGanttContext = (part: string) => {
  const context = useContext(GanttContext);
  if (!context) throw new Error(`${part} must be inside a Gantt.`);
  return context;
};

export type GanttRowContextValue = {
  rowId: string;
  /** Top of a bar in `lane`, in pixels from the top of the lane area. */
  barTop: (lane: number) => number;
  barHeight: number;
  height: number;
};

export const GanttRowContext = createContext<GanttRowContextValue | null>(null);

/** Pixel geometry from the scale. The only inline style a Gantt part sets. */
export type GanttBox = {
  left?: number;
  width?: number;
  top?: number;
  bottom?: number;
  height?: number;
};

export const place = (box: GanttBox): CSSProperties => box;
