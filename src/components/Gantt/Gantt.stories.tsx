import { useMemo, useState } from 'react';

import {
  expect,
  fireEvent,
  fn,
  userEvent,
  waitFor,
  within,
} from 'storybook/test';

import { HStack, VStack } from '@styled-system/jsx';

import { Box } from '../Box';
import { Icon } from '../Icon';
import { IconButton } from '../IconButton';
import { Tag } from '../Tag';
import { Text } from '../Text';

import {
  DAY_END,
  DAY_START,
  WEEK_START,
  allowedRows,
  at,
  bars as sampleBars,
  groups,
  rowName,
  rows,
  shiftHours,
  type SampleBar,
} from './ganttSample';
import { createGanttScale } from './ganttScale';

import {
  Gantt,
  GanttBar,
  GanttGroup,
  GanttLoad,
  GanttMarker,
  GanttRange,
  GanttRow,
  type GanttMove,
} from './index';

import type { Meta, StoryObj } from '@storybook/react-vite';

const dayText = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});
const timeText = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
});
const span = (start: Date, end: Date) =>
  `${dayText.format(start)} ${timeText.format(start)} – ${dayText.format(end)} ${timeText.format(end)}`;

const loadLevel = (share: number) =>
  share >= 0.95 ? 'full' : share >= 0.7 ? 'high' : share > 0 ? 'ok' : 'none';

type BoardProps = {
  hourWidth?: number;
  readOnlyReason?: string;
  draft?: boolean;
  /** Bars to highlight; the rest dim. */
  selected?: string[];
  onMove?: (move: GanttMove) => void;
  onOpen?: (id: string) => void;
};

/** The schedule board by work location, as the scheduling prototype shows it. */
const ShopBoard = ({
  hourWidth = 14,
  readOnlyReason,
  draft,
  selected = [],
  onMove,
  onOpen,
}: BoardProps) => {
  const [bars, setBars] = useState<SampleBar[]>(sampleBars);
  const [hovered, setHovered] = useState<string | null>(null);
  const scale = useMemo(
    () =>
      createGanttScale({
        start: WEEK_START,
        days: 5,
        dayStart: DAY_START,
        dayEnd: DAY_END,
        hourWidth,
      }),
    [hourWidth],
  );
  const material = bars.find(
    (b) => b.material && (b.id === hovered || selected.includes(b.id)),
  );

  const canDrop = (move: GanttMove) => {
    const bar = bars.find((b) => b.id === move.barId);
    if (!bar) return 'Unknown bar';
    const allowed = allowedRows(bar);
    return allowed.includes(move.rowId)
      ? true
      : `${rowName(move.rowId)} cannot run ${bar.id}. It can run on ${allowed.map(rowName).join(', ')}.`;
  };

  const move = (m: GanttMove) => {
    setBars((prev) =>
      prev.map((b) =>
        b.id === m.barId
          ? { ...b, rowId: m.rowId, start: m.start, end: m.end }
          : b,
      ),
    );
    onMove?.(m);
  };

  return (
    <Gantt
      scale={scale}
      label="Production schedule"
      rowHeader="Work location"
      now={at(1, 10, 30)}
      draft={draft}
      readOnlyReason={readOnlyReason}
      onBarMove={move}
      canDrop={canDrop}
    >
      {material?.material && (
        <GanttMarker
          at={material.material}
          tone="warning"
          label={`${material.id} material arrives`}
        />
      )}
      {groups.map((g) => (
        <GanttGroup
          key={g.id}
          label={g.label}
          description={g.description}
          emphasis={g.emphasis}
        >
          {rows
            .filter((r) => r.group === g.id)
            .map((r) => {
              const hours = shiftHours[r.id] ?? 8;
              return (
                <GanttRow
                  key={r.id}
                  id={r.id}
                  label={r.name}
                  meta={r.meta}
                  lanes={r.lanes}
                  showLoad
                  summary={{
                    title: `${r.name} · booked per day`,
                    text: r.load
                      .map(
                        (l, d) =>
                          `${dayText.format(at(d, 0))}: ${Math.round(l * 100)}%`,
                      )
                      .join(' · '),
                  }}
                  actions={
                    <IconButton
                      iconName="dots"
                      altText={`Change ${r.name} availability`}
                      variant="ghost"
                      size="sm"
                    />
                  }
                >
                  {r.load.map((l, d) => (
                    <GanttLoad
                      key={d}
                      start={at(d, 0)}
                      end={at(d + 1, 0)}
                      level={loadLevel(l)}
                      title={dayText.format(at(d, 0))}
                      text={`${Math.round(l * 100)}% of ${hours} h booked`}
                    />
                  ))}
                  {hours < 8 &&
                    r.load.map((_, d) => (
                      <GanttRange
                        key={d}
                        start={at(d, 7 + hours)}
                        end={at(d, 15)}
                      />
                    ))}
                  {r.down && (
                    <GanttRange
                      start={at(r.down.day, r.down.from)}
                      end={at(r.down.day, r.down.to)}
                      kind="down"
                    />
                  )}
                  {r.off !== undefined && (
                    <GanttRange
                      start={at(r.off, 0)}
                      end={at(r.off + 1, 0)}
                      kind="unavailable"
                    />
                  )}
                  {bars
                    .filter((b) => b.rowId === r.id)
                    .map((b) => (
                      <GanttBar
                        key={b.id}
                        id={b.id}
                        start={b.start}
                        end={b.end}
                        lane={b.lane}
                        name={
                          b.hold
                            ? `Hold · Quote ${b.order} · ${b.customer}`
                            : `${b.id} · ${b.customer}`
                        }
                        label={b.hold ? `Hold · Q ${b.order}` : b.id}
                        description={[
                          `${b.part}`,
                          span(b.start, b.end),
                          `Ships ${dayText.format(at(b.ship, 0))}${b.late ? ' · late' : ''}`,
                          b.locked ? 'Locked: Manual, by Maya Chen' : null,
                          b.setupSaved
                            ? 'Setup skipped: same part ran just before'
                            : null,
                          b.material
                            ? `Waits on material until ${dayText.format(b.material)}`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                        icon={
                          b.material ? (
                            <Icon name="package" size="12" aria-hidden />
                          ) : b.setupSaved ? (
                            <Icon name="repeat" size="12" aria-hidden />
                          ) : undefined
                        }
                        tone={
                          b.hold ? 'neutral' : b.late ? 'danger' : 'default'
                        }
                        variant={b.hold ? 'outline' : 'solid'}
                        locked={b.locked}
                        selected={selected.includes(b.id)}
                        dimmed={selected.length > 0 && !selected.includes(b.id)}
                        movable={!b.hold}
                        moveBlockedReason={
                          b.locked
                            ? `${b.id} cannot move. Locked: Manual, by Maya Chen. Unlock it in its line schedule first.`
                            : null
                        }
                        onClick={() => onOpen?.(b.id)}
                        onPointerEnter={() => setHovered(b.id)}
                        onPointerLeave={() => setHovered(null)}
                      />
                    ))}
                </GanttRow>
              );
            })}
        </GanttGroup>
      ))}
    </Gantt>
  );
};

/**
 * A time chart for schedules: rows of bars on a day axis.
 *
 * - `createGanttScale` builds the axis. Each day shows only the work-day
 *   window, so pixel distance is working time.
 * - `GanttGroup` bands, `GanttRow` with a pinned label, lanes and a load strip
 * - `GanttBar` tones and kinds: booked, reserved (`outline`), before a change
 *   (`baseline`), calendar wait (`wait`); locked, selected and dimmed
 * - `GanttRange` hatches off-shift, down and unavailable time
 * - `GanttMarker` ticks inside a row, or lines across the chart
 * - Drag in time and across rows with snapping; `canDrop` refuses with a reason
 * - Keyboard: one tab stop per row, arrows between bars, Shift+Left/Right
 *   moves a bar one day, Escape cancels a drag
 */
const meta = {
  title: 'Components/Gantt',
  component: Gantt,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Gantt>;

export default meta;
type Story = StoryObj<typeof meta>;

const baseArgs = {
  scale: createGanttScale({
    start: WEEK_START,
    days: 5,
    dayStart: DAY_START,
    dayEnd: DAY_END,
  }),
  label: 'Production schedule',
};

/** Rows by work location. Drag a bar within the CNC mill pool; the 5-axis mill refuses it. */
export const Default: Story = {
  args: baseArgs,
  render: () => <ShopBoard onMove={fn()} onOpen={fn()} />,
};

/** A scenario that is not applied yet: a warning border, the moved line outlined, the rest dimmed. */
export const Draft: Story = {
  args: baseArgs,
  render: () => <ShopBoard draft selected={['10480-3']} />,
};

/** Wider hours show hour ticks in the header. */
export const Zoomed: Story = {
  args: baseArgs,
  render: () => <ShopBoard hourWidth={48} />,
};

/** Bars stay clickable and focusable. A drag or nudge shows the reason. */
export const ReadOnly: Story = {
  args: baseArgs,
  render: () => (
    <ShopBoard readOnlyReason="Only a planner can change the schedule." />
  ),
};

const lineScale = createGanttScale({
  start: WEEK_START,
  days: 5,
  dayStart: DAY_START,
  dayEnd: DAY_END,
});

/** Dense rows by order line: hues by work area, a wait for curing, and a ship-date tick. */
export const OrderLines: Story = {
  args: { ...baseArgs, scale: lineScale },
  render: () => (
    <Gantt
      scale={lineScale}
      label="Schedule by order line"
      rowHeader="Order line"
    >
      <GanttRow
        id="10487-1"
        size="sm"
        label="10487-1 · Bluegate Medical"
        actions={<Tag hue="red">Late</Tag>}
      >
        <GanttBar
          id="10487-1-0"
          name="10487-1 · Extrude"
          label="Extrude"
          start={at(0, 7)}
          end={at(0, 10)}
          tone="tan"
        />
        <GanttBar
          id="10487-1-1"
          name="10487-1 · Paint"
          label="Paint"
          start={at(0, 10)}
          end={at(0, 12)}
          tone="pink"
        />
        <GanttBar
          id="10487-1-w"
          name="10487-1 · Wait: cure 2 h"
          label="Wait"
          description="Calendar time; it uses no capacity."
          start={at(0, 12)}
          end={at(0, 14)}
          variant="wait"
        />
        <GanttBar
          id="10487-1-2"
          name="10487-1 · Assemble"
          label="Assemble"
          start={at(0, 14)}
          end={at(1, 11)}
          tone="violet"
        />
        <GanttBar
          id="10487-1-3"
          name="10487-1 · Inspect"
          label="Inspect"
          start={at(2, 8)}
          end={at(2, 10)}
          tone="grass"
        />
        <GanttMarker at={at(2, 0)} />
      </GanttRow>
      <GanttRow
        id="10488-1"
        size="sm"
        label="10488-1 · Orchard Labs"
        actions={<Tag hue="orange">Partial</Tag>}
      >
        <GanttBar
          id="10488-1-0"
          name="10488-1 · Mill"
          label="Mill"
          start={at(0, 9)}
          end={at(1, 9)}
        />
        <GanttBar
          id="10488-1-1"
          name="10488-1 · Inspect"
          label="Inspect"
          start={at(1, 9)}
          end={at(1, 11)}
          tone="grass"
        />
        <GanttMarker at={at(3, 0)} />
      </GanttRow>
      <GanttRow
        id="10489-1"
        size="sm"
        label="10489-1 · Harbor Defense"
        selected
      >
        <GanttBar
          id="10489-1-0"
          name="10489-1 · Mill"
          label="Mill"
          icon={<Icon name="package" size="12" aria-hidden />}
          description="Waits on material: PO 4471, due Tue"
          start={at(1, 7)}
          end={at(2, 9)}
          selected
        />
        <GanttMarker at={at(4, 0)} />
      </GanttRow>
    </Gantt>
  ),
};

/** Before and after a change: a dashed `baseline` where it ran, a solid bar where it runs, and the ship tick. */
export const BeforeAfter: Story = {
  args: { ...baseArgs, scale: lineScale },
  render: () => (
    <VStack alignItems="stretch" gap="8">
      <HStack gap="8">
        <Tag hue="slate">Dashed: before</Tag>
        <Tag hue="blue">Solid: after</Tag>
        <Tag hue="slate">Dark tick: ship date</Tag>
      </HStack>
      <Gantt
        scale={lineScale}
        label="Lines that become late"
        rowHeader="Become late"
      >
        {[
          {
            id: '10471-1',
            before: [at(0, 13), at(1, 11)],
            after: [at(1, 8), at(2, 14)],
            ship: 2,
          },
          {
            id: '10476-2',
            before: [at(1, 9), at(1, 14)],
            after: [at(2, 7), at(3, 9)],
            ship: 2,
          },
        ].map((l) => (
          <GanttRow key={l.id} id={l.id} label={l.id} size="sm" lanes={2}>
            <GanttBar
              id={`${l.id}-b`}
              name={`${l.id} before`}
              label=""
              start={l.before[0]!}
              end={l.before[1]!}
              variant="baseline"
              lane={0}
            />
            <GanttBar
              id={`${l.id}-a`}
              name={`${l.id} after`}
              label=""
              start={l.after[0]!}
              end={l.after[1]!}
              tone="danger"
              lane={1}
            />
            <GanttMarker at={at(l.ship + 1, 0)} />
          </GanttRow>
        ))}
      </Gantt>
    </VStack>
  ),
};

/** Skeleton rows while the plan loads. */
export const Loading: Story = {
  args: {
    ...baseArgs,
    rowHeader: 'Work location',
    loading: true,
    loadingRows: 4,
  },
};

/** No rows: the empty state shows instead. */
export const Empty: Story = {
  args: {
    ...baseArgs,
    rowHeader: 'Order line',
    emptyState: (
      <Box>
        <Text textStyle="body.md" color="text">
          No order lines are scheduled
        </Text>
        <Text textStyle="body.sm">
          Schedule lines from the queue to see them here.
        </Text>
      </Box>
    ),
  },
};

export const KeyboardBehavior: Story = {
  name: 'Test: keyboard',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  args: baseArgs,
  render: () => <ShopBoard />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole('button', {
      name: '10468-2 · Northwind Avionics',
    });
    const second = canvas.getByRole('button', {
      name: '10471-1 · Bluegate Medical',
    });
    // One tab stop per row.
    await expect(first).toHaveAttribute('tabindex', '0');
    await expect(second).toHaveAttribute('tabindex', '-1');
    first.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(second).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(
      canvas.getByRole('button', { name: '10480-3 · Harbor Defense' }),
    ).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(
      document.activeElement?.closest('[data-gantt-row]'),
    ).toHaveAttribute('data-gantt-row', 'mill-2');
    // A locked bar refuses a nudge with its reason.
    first.focus();
    await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Locked: Manual',
    );
    // An unlocked bar moves one day.
    canvas.getByRole('button', { name: '10475-1 · Orchard Labs' }).focus();
    await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');
    await waitFor(() =>
      expect(canvas.getByRole('status')).toHaveTextContent(
        '10475-1 · Orchard Labs moved to Tue, Oct 13',
      ),
    );
  },
};

const dragTo = async (bar: HTMLElement, target: HTMLElement, dx: number) => {
  const from = bar.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const x = from.left + 10;
  const y = from.top + from.height / 2;
  const init = { pointerId: 7, button: 0, isPrimary: true };
  fireEvent.pointerDown(bar, { ...init, clientX: x, clientY: y });
  fireEvent.pointerMove(bar, {
    ...init,
    clientX: x + dx,
    clientY: to.top + to.height / 2,
  });
  fireEvent.pointerUp(bar, {
    ...init,
    clientX: x + dx,
    clientY: to.top + to.height / 2,
  });
};

const onDragMove = fn();

export const DragBehavior: Story = {
  name: 'Test: drag',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  args: baseArgs,
  render: () => <ShopBoard onMove={onDragMove} />,
  play: async ({ canvasElement }) => {
    onDragMove.mockClear();
    const canvas = within(canvasElement);
    const rowEl = (id: string) =>
      canvasElement.querySelector<HTMLElement>(
        `[data-gantt-row="${id}"] > div:last-child`,
      )!;
    // Across the pool: allowed.
    await dragTo(
      canvas.getByRole('button', { name: '10475-1 · Orchard Labs' }),
      rowEl('mill-1'),
      30,
    );
    await expect(onDragMove).toHaveBeenCalledTimes(1);
    await expect(onDragMove.mock.calls[0]![0]).toMatchObject({
      barId: '10475-1',
      fromRowId: 'mill-2',
      rowId: 'mill-1',
      via: 'pointer',
    });
    // Out of the pool: refused with the reason.
    await dragTo(
      canvas.getByRole('button', { name: '10477-1 · Orchard Labs' }),
      rowEl('five-axis'),
      10,
    );
    await expect(onDragMove).toHaveBeenCalledTimes(1);
    await expect(canvas.getByRole('status')).toHaveTextContent(
      '5-axis mill cannot run 10477-1',
    );
    // Locked: refused with the lock reason.
    await dragTo(
      canvas.getByRole('button', { name: '10468-2 · Northwind Avionics' }),
      rowEl('mill-1'),
      40,
    );
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Unlock it in its line schedule first',
    );
  },
};
