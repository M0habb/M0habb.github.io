import type { KeyboardEvent } from 'react';

export function handleTablistKeyDown<T extends string>(
  event: KeyboardEvent<HTMLButtonElement>,
  ids: readonly T[],
  currentIndex: number,
  onSelect: (id: T) => void,
  idPrefix: string,
) {
  let nextIndex = -1;
  if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % ids.length;
  else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + ids.length) % ids.length;
  else if (event.key === 'Home') nextIndex = 0;
  else if (event.key === 'End') nextIndex = ids.length - 1;
  else return;

  event.preventDefault();
  const nextId = ids[nextIndex];
  onSelect(nextId);
  const target = document.getElementById(`${idPrefix}-tab-${nextId}`);
  target?.focus();
}
