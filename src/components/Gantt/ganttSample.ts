// Invented shop for stories. Fixed dates keep snapshots stable.

/** Monday of the sample week. */
export const WEEK_START = new Date(2026, 9, 12);
/** Work day: 7:00am – 3:00pm. */
export const DAY_START = 7 * 60;
export const DAY_END = 15 * 60;

/** A time on a sample day: day 0 is Monday. */
export const at = (day: number, hour: number, minute = 0) =>
  new Date(2026, 9, 12 + day, hour, minute);

export type SampleRow = {
  id: string;
  name: string;
  meta: string;
  group: string;
  lanes?: number;
  /** Day and hours down, if any. */
  down?: { day: number; from: number; to: number };
  /** A day off. */
  off?: number;
  /** Booked share per day, 0–1. */
  load: number[];
};

export type SampleBar = {
  id: string;
  rowId: string;
  order: string;
  customer: string;
  part: string;
  start: Date;
  end: Date;
  late?: boolean;
  locked?: boolean;
  material?: Date;
  setupSaved?: boolean;
  lane?: number;
  hold?: boolean;
  ship: number;
};

export type SampleGroup = {
  id: string;
  label: string;
  description?: string;
  emphasis: 'default' | 'subtle' | 'strong';
};

export const groups: SampleGroup[] = [
  {
    id: 'mills',
    label: 'CNC mills',
    description: 'Pool of 3 · work can move between these',
    emphasis: 'strong',
  },
  {
    id: 'five-axis',
    label: 'Exclusive work location',
    description: 'Only this work location can run its work',
    emphasis: 'subtle',
  },
  { id: 'finishing', label: 'Finishing', emphasis: 'default' },
];

export const rows: SampleRow[] = [
  {
    id: 'mill-1',
    name: 'CNC mill 1',
    meta: '8 h, 1st shift',
    group: 'mills',
    load: [0.9, 1, 0.6, 0.4, 0.2],
  },
  {
    id: 'mill-2',
    name: 'CNC mill 2',
    meta: '8 h, 1st shift · Wed: down 10:00am – 1:00pm',
    group: 'mills',
    down: { day: 2, from: 10, to: 13 },
    load: [0.7, 0.8, 0.5, 0.3, 0],
  },
  {
    id: 'mill-3',
    name: 'CNC mill 3',
    meta: '6 h, 1st shift',
    group: 'mills',
    load: [0.5, 0.95, 0.75, 0.2, 0.1],
  },
  {
    id: 'five-axis',
    name: '5-axis mill',
    meta: '8 h, 1st shift · Fri: unavailable',
    group: 'five-axis',
    off: 4,
    load: [1, 1, 0.9, 0.6, 0],
  },
  {
    id: 'oven',
    name: 'Curing oven',
    meta: 'Parallel, 3 segments',
    group: 'finishing',
    lanes: 3,
    load: [0.6, 0.7, 0.3, 0.2, 0],
  },
];

/** Hours each row works. Anything else in the 7–3 window is off shift. */
export const shiftHours: Record<string, number> = { 'mill-3': 6 };

export const bars: SampleBar[] = [
  {
    id: '10468-2',
    rowId: 'mill-1',
    order: '10468',
    customer: 'Northwind Avionics',
    part: 'Sensor housing',
    start: at(0, 7),
    end: at(0, 13),
    ship: 2,
    locked: true,
  },
  {
    id: '10471-1',
    rowId: 'mill-1',
    order: '10471',
    customer: 'Bluegate Medical',
    part: 'Pump bracket',
    start: at(0, 13),
    end: at(1, 11),
    ship: 1,
    late: true,
  },
  {
    id: '10472-1',
    rowId: 'mill-1',
    order: '10472',
    customer: 'Bluegate Medical',
    part: 'Pump bracket',
    start: at(1, 11),
    end: at(1, 15),
    ship: 3,
    setupSaved: true,
  },
  {
    id: '10480-3',
    rowId: 'mill-1',
    order: '10480',
    customer: 'Harbor Defense',
    part: 'Gearbox cover',
    start: at(2, 8),
    end: at(2, 14),
    ship: 4,
    material: at(2, 0),
  },
  {
    id: '10475-1',
    rowId: 'mill-2',
    order: '10475',
    customer: 'Orchard Labs',
    part: 'Lens mount',
    start: at(0, 7, 30),
    end: at(1, 9),
    ship: 2,
  },
  {
    id: '10476-2',
    rowId: 'mill-2',
    order: '10476',
    customer: 'Northwind Avionics',
    part: 'Panel frame',
    start: at(1, 9),
    end: at(1, 14),
    ship: 1,
    late: true,
  },
  {
    id: 'hold-Q2207',
    rowId: 'mill-2',
    order: 'Q2207',
    customer: 'Kestrel Robotics',
    part: 'Gearbox assembly',
    start: at(3, 7),
    end: at(3, 15),
    ship: 4,
    hold: true,
  },
  {
    id: '10477-1',
    rowId: 'mill-3',
    order: '10477',
    customer: 'Orchard Labs',
    part: 'Lens mount',
    start: at(1, 7),
    end: at(2, 12),
    ship: 3,
  },
  {
    id: '10462-1',
    rowId: 'five-axis',
    order: '10462',
    customer: 'Harbor Defense',
    part: 'Impeller',
    start: at(0, 7),
    end: at(2, 11),
    ship: 2,
    locked: true,
  },
  {
    id: '10463-1',
    rowId: 'five-axis',
    order: '10463',
    customer: 'Kestrel Robotics',
    part: 'Turbine blade',
    start: at(2, 11),
    end: at(3, 12),
    ship: 3,
    late: true,
  },
  {
    id: '10487-1',
    rowId: 'oven',
    order: '10487',
    customer: 'Bluegate Medical',
    part: 'Steel enclosure',
    start: at(0, 8),
    end: at(0, 14),
    ship: 2,
    lane: 0,
  },
  {
    id: '10488-1',
    rowId: 'oven',
    order: '10488',
    customer: 'Orchard Labs',
    part: 'Cover plate',
    start: at(0, 9),
    end: at(1, 10),
    ship: 2,
    lane: 1,
  },
  {
    id: '10489-1',
    rowId: 'oven',
    order: '10489',
    customer: 'Harbor Defense',
    part: 'Cover plate',
    start: at(1, 8),
    end: at(1, 13),
    ship: 3,
    lane: 2,
  },
];

/** Which rows can run each bar's work: a pool shares, the 5-axis mill does not. */
export const allowedRows = (bar: SampleBar) =>
  bar.rowId.startsWith('mill-') ? ['mill-1', 'mill-2', 'mill-3'] : [bar.rowId];

export const rowName = (id: string) =>
  rows.find((r) => r.id === id)?.name ?? id;
