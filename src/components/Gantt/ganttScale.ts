/** Options for {@link createGanttScale}. */
export type GanttScaleOptions = {
  /** First day shown. Only its date is used; the time of day is ignored. */
  start: Date;
  /** Number of visible days. Hidden days do not count. */
  days: number;
  /**
   * Width of one hour in pixels. Wider hours show hour ticks in the header.
   * @default 14
   */
  hourWidth?: number;
  /**
   * Minutes after midnight where each day column starts, such as `420` for
   * 7:00am. Time outside `dayStart`–`dayEnd` is not drawn.
   * @default 0
   */
  dayStart?: number;
  /**
   * Minutes after midnight where each day column ends, such as `900` for
   * 3:00pm.
   * @default 1440
   */
  dayEnd?: number;
  /** Returns true for a day to leave out of the axis, such as a weekend. */
  hideDay?: (date: Date) => boolean;
};

/** One visible day on a {@link GanttScale}. */
export type GanttScaleDay = {
  /** Midnight of the day, local time. */
  date: Date;
  /** Left edge of the day column in pixels. */
  x: number;
};

/**
 * Maps dates to pixels for a `Gantt`. Each visible day is one column of the
 * same width; only the `dayStart`–`dayEnd` window of each day is drawn, so
 * pixel distance is working time. Build one with {@link createGanttScale}.
 */
export type GanttScale = {
  /** Visible days in order. */
  days: GanttScaleDay[];
  /** Width of one day column in pixels. */
  dayWidth: number;
  /** Width of the whole axis in pixels. */
  width: number;
  /** Width of one hour in pixels. */
  hourWidth: number;
  /** Day window start, in minutes after midnight. */
  dayStart: number;
  /** Day window end, in minutes after midnight. */
  dayEnd: number;
  /**
   * Pixel position of a date. A time outside the day window is clamped to it;
   * a date on a hidden day lands at the start of the next visible day.
   */
  x: (date: Date) => number;
  /**
   * Date at a pixel position. At an exact day boundary, `edge: 'end'` returns
   * the end of the earlier day instead of the start of the later one.
   */
  dateAt: (x: number, edge?: 'start' | 'end') => Date;
  /** Rounds a pixel position to the nearest `minutes` step inside its day. */
  snapX: (x: number, minutes: number) => number;
  /** Moves a date by whole visible days, keeping its time of day. */
  shiftDays: (date: Date, days: number) => Date;
};

const MS_PER_MINUTE = 60_000;

const midnight = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const addCalendarDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * Builds the {@link GanttScale} a `Gantt` draws with. The app uses the same
 * scale to turn a drop position back into dates.
 *
 * @example
 * ```ts
 * const scale = createGanttScale({ start: new Date(), days: 10, dayStart: 420, dayEnd: 900 });
 * ```
 */
export const createGanttScale = (options: GanttScaleOptions): GanttScale => {
  const {
    start,
    days: dayCount,
    hourWidth = 14,
    dayStart = 0,
    dayEnd = 1440,
    hideDay,
  } = options;
  const from = clamp(dayStart, 0, 1439);
  const to = clamp(dayEnd, from + 1, 1440);
  const pxPerMinute = hourWidth / 60;
  const dayWidth = (to - from) * pxPerMinute;

  const days: GanttScaleDay[] = [];
  // A hideDay that hides everything must not loop forever.
  for (
    let d = 0, guard = 0;
    days.length < dayCount && guard < dayCount * 7 + 7;
    d++, guard++
  ) {
    const date = addCalendarDays(midnight(start), d);
    if (!hideDay?.(date)) days.push({ date, x: days.length * dayWidth });
  }
  const width = days.length * dayWidth;

  const x = (date: Date) => {
    if (!days.length) return 0;
    const t = date.getTime();
    const first = days[0]!;
    if (t < first.date.getTime()) return 0;
    for (let i = 0; i < days.length; i++) {
      const day = days[i]!;
      const next = addCalendarDays(day.date, 1).getTime();
      if (t < day.date.getTime()) return day.x;
      if (t < next) {
        const minute = (t - day.date.getTime()) / MS_PER_MINUTE;
        return day.x + (clamp(minute, from, to) - from) * pxPerMinute;
      }
    }
    return width;
  };

  const dateAt = (px: number, edge: 'start' | 'end' = 'start') => {
    if (!days.length) return midnight(start);
    const p = clamp(px, 0, width);
    let index = Math.floor(p / dayWidth);
    if (edge === 'end' && index > 0 && p === index * dayWidth) index -= 1;
    index = clamp(index, 0, days.length - 1);
    const day = days[index]!;
    const minute = from + (p - day.x) / pxPerMinute;
    return new Date(day.date.getTime() + Math.round(minute) * MS_PER_MINUTE);
  };

  const snapX = (px: number, minutes: number) => {
    if (!days.length || minutes <= 0) return px;
    const index = clamp(Math.floor(px / dayWidth), 0, days.length - 1);
    const step = minutes * pxPerMinute;
    const within = clamp(
      Math.round((px - index * dayWidth) / step) * step,
      0,
      dayWidth,
    );
    return index * dayWidth + within;
  };

  const shiftDays = (date: Date, by: number) => {
    const px = x(date);
    const index = clamp(
      Math.floor(px / dayWidth),
      0,
      Math.max(0, days.length - 1),
    );
    const target = days[clamp(index + by, 0, days.length - 1)];
    if (!target) return date;
    return new Date(
      target.date.getTime() + (date.getTime() - midnight(date).getTime()),
    );
  };

  return {
    days,
    dayWidth,
    width,
    hourWidth,
    dayStart: from,
    dayEnd: to,
    x,
    dateAt,
    snapX,
    shiftDays,
  };
};
