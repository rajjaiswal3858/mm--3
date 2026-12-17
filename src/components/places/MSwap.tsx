'use client';

// Keyed Vue <Transition name="-t-m"> (no mode): when the key changes the old element leaves while the
// new one enters at the same time, using x-enter-from/-active/-to and x-leave-from/-active/-to classes.
import { CSSProperties, useEffect, useRef, useState } from 'react';

type Item = { id: number; key: string | number; text: string; cls: string };

export default function MSwap({
  itemKey, text, className, style, name = '-t-m', enterMs, leaveMs, attrs,
}: {
  itemKey: string | number;
  text: string;
  className: string;
  style?: CSSProperties;
  name?: string;
  enterMs: number;
  leaveMs: number;
  attrs?: Record<string, string>;
}) {
  const seq = useRef(1);
  const [items, setItems] = useState<Item[]>([{ id: 0, key: itemKey, text, cls: '' }]);
  const lastKey = useRef(itemKey);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (itemKey === lastKey.current) return;
    lastKey.current = itemKey;
    const id = seq.current++;
    const setCls = (pred: (i: Item) => boolean, cls: string) => setItems((list) => list.map((i) => (pred(i) ? { ...i, cls } : i)));
    setItems((list) => [
      ...list.map((i) => ({ ...i, cls: `${name}-leave-from ${name}-leave-active` })),
      { id, key: itemKey, text, cls: `${name}-enter-from ${name}-enter-active` },
    ]);
    const leavingIds = new Set(items.map((i) => i.id));
    const r1 = requestAnimationFrame(() => {
      const r2 = requestAnimationFrame(() => {
        setItems((list) => list.map((i) => (i.id === id ? { ...i, cls: `${name}-enter-active ${name}-enter-to` } : leavingIds.has(i.id) ? { ...i, cls: `${name}-leave-active ${name}-leave-to` } : i)));
      });
      timers.current.push(r2);
    });
    timers.current.push(r1);
    timers.current.push(window.setTimeout(() => setCls((i) => i.id === id, ''), enterMs));
    timers.current.push(window.setTimeout(() => setItems((list) => list.filter((i) => !leavingIds.has(i.id))), leaveMs));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemKey]);

  useEffect(() => () => timers.current.forEach((t) => { clearTimeout(t); cancelAnimationFrame(t); }), []);

  return (
    <>
      {items.map((i) => (
        <span key={i.id} className={[className, i.cls].filter(Boolean).join(' ')} style={style} {...attrs}>
          {i.text}
        </span>
      ))}
    </>
  );
}
