import { createContext } from 'react';

/** One open `ModalWrapper` in the stack of open dialogs. */
export type ModalStackEntry = {
  /** The closest `ModalWrapper` that renders this one, if any. */
  parent: ModalStackEntry | null;
  /** Sends a dismiss request to this dialog's `onOpenChange`. */
  requestClose: (event?: Event) => void;
};

/** Open dialogs, bottom first. The last entry is the topmost dialog. */
const stack: ModalStackEntry[] = [];

const isAncestor = (entry: ModalStackEntry, descendant: ModalStackEntry) => {
  for (let node = descendant.parent; node; node = node.parent) {
    if (node === entry) return true;
  }
  return false;
};

/**
 * Adds an open dialog to the stack and returns the function that removes it.
 *
 * A dialog that opens later sits above the dialogs already open. When a parent
 * and the child it renders open in the same commit, the child's effect runs
 * first, so the parent is placed below its own descendants.
 */
export const pushModal = (entry: ModalStackEntry) => {
  const descendantIndex = stack.findIndex((other) => isAncestor(entry, other));
  if (descendantIndex === -1) {
    stack.push(entry);
  } else {
    stack.splice(descendantIndex, 0, entry);
  }
  return () => {
    const index = stack.indexOf(entry);
    if (index !== -1) stack.splice(index, 1);
  };
};

/** Returns the topmost open dialog, or `undefined` when none is open. */
export const topModal = () => stack.at(-1);

/** The closest `ModalWrapper` entry above a component in the React tree. */
export const ModalStackContext = createContext<ModalStackEntry | null>(null);
