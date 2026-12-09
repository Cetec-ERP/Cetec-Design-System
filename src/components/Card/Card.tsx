import type { MouseEvent, ReactNode } from 'react';

import { cx } from '@styled-system/css';
import { card, type CardVariantProps } from '@styled-system/recipes';

import { dsComponent } from '~/utils/dsComponent';
import { splitProps } from '~/utils/splitProps';

import { Box, type BoxProps } from '../Box';

/** Props accepted by {@link Card}. */
export type CardProps = Omit<BoxProps, keyof CardVariantProps> &
  CardVariantProps & {
    /** Destination that makes the entire card render as a link. */
    href?: string;
    /** Card content. */
    children?: string | ReactNode;
    /** Marks the card as currently grabbed by a drag interaction. */
    /** @default false */
    grabbed?: boolean;
    /**
     * Disables the rendered button. A link card drops its `href`, so it cannot
     * be opened by click, middle-click, or the context menu, and stays
     * focusable with `aria-disabled`.
     */
    /** @default false */
    disabled?: boolean;
    /** Forces button semantics and interactive styling without an `href`. */
    /** @default false */
    interactive?: boolean;
  };

/**
 * Groups related content in a visual container that can optionally navigate or
 * act as a control.
 *
 * A card with `href` renders an anchor. A card that is otherwise interactive
 * renders a button; a non-interactive card renders a `div`. Avoid nesting other
 * interactive elements inside an interactive card.
 *
 * @example
 * ```tsx
 * <Card href="/orders/123">Order 123</Card>
 * ```
 */
export const Card = (props: CardProps) => {
  const {
    variant,
    href,
    onClick,
    children,
    disabled,
    grabbed,
    interactive,
    ...rest
  } = props;
  const [className, otherProps] = splitProps(rest);

  // Determine if card should be interactive based on props (used for styling)
  const isInteractive = interactive || Boolean(href) || Boolean(onClick);

  return (
    <Box
      {...dsComponent('Card')}
      {...(href
        ? ({
            as: 'a',
            // A live href still opens on middle-click or from the context
            // menu, so a disabled link drops it and keeps its role and focus.
            ...(disabled ? { role: 'link', tabIndex: 0 } : { href }),
            onClick: disabled
              ? (e: MouseEvent<HTMLAnchorElement>) => e.preventDefault()
              : onClick,
          } satisfies BoxProps<'a'>)
        : isInteractive
          ? ({
              as: 'button',
              type: 'button',
              disabled,
              onClick,
            } satisfies BoxProps<'button'>)
          : ({
              as: 'div',
            } satisfies BoxProps<'div'>))}
      data-grabbed={grabbed}
      className={cx(card({ variant, interactive: isInteractive }), className)}
      aria-disabled={disabled}
      {...otherProps}
    >
      {children}
    </Box>
  );
};
