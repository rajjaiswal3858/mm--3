'use client';

// React equivalent of Vue's <Transition name="x" :duration="{enter, leave}">.
// Applies x-enter-from / x-enter-active / x-enter-to and x-leave-from / x-leave-active / x-leave-to
// to the single child element on mount/unmount, exactly like Vue, so the original CSS transitions work.
import { cloneElement, isValidElement, ReactElement, ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';

type Stage = 'hidden' | 'enter-from' | 'enter-to' | 'shown' | 'leave-from' | 'leave-to';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function VTransition({
  show,
  name,
  duration,
  appear = false,
  onAfterLeave,
  children,
}: {
  show: boolean;
  name: string;
  duration: { enter: number; leave: number } | number;
  appear?: boolean;
  onAfterLeave?: () => void;
  children: ReactElement<{ className?: string }> | null | false;
}) {
  const enterMs = typeof duration === 'number' ? duration : duration.enter;
  const leaveMs = typeof duration === 'number' ? duration : duration.leave;
  const [stage, setStage] = useState<Stage>(show ? (appear ? 'enter-from' : 'shown') : 'hidden');
  const lastChild = useRef(children);
  if (children) lastChild.current = children;
  const timers = useRef<Array<() => void>>([]);
  const clear = () => {
    timers.current.forEach((cancel) => cancel());
    timers.current = [];
  };
  const frame2 = (fn: () => void) => {
    let r2 = 0;
    const r1 = requestAnimationFrame(() => (r2 = requestAnimationFrame(fn)));
    timers.current.push(() => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); });
  };
  const after = (ms: number, fn: () => void) => {
    const t = window.setTimeout(fn, ms);
    timers.current.push(() => clearTimeout(t));
  };

  useIsoLayoutEffect(() => {
    if (show && (stage === 'hidden' || stage === 'leave-from' || stage === 'leave-to')) {
      clear();
      setStage('enter-from');
    } else if (!show && (stage === 'shown' || stage === 'enter-from' || stage === 'enter-to')) {
      clear();
      setStage('leave-from');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  useEffect(() => {
    // Vue swaps *-from for *-to on the next frame, then removes the classes after the duration.
    if (stage === 'enter-from') frame2(() => setStage('enter-to'));
    else if (stage === 'enter-to') after(enterMs, () => setStage('shown'));
    else if (stage === 'leave-from') frame2(() => setStage('leave-to'));
    else if (stage === 'leave-to') after(leaveMs, () => { setStage('hidden'); onAfterLeave?.(); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  useEffect(() => () => clear(), []);

  if (stage === 'hidden') return null;
  const child = (children || lastChild.current) as ReactElement<{ className?: string }>;
  if (!isValidElement(child)) return null;

  const extra =
    stage === 'enter-from' ? `${name}-enter-from ${name}-enter-active`
    : stage === 'enter-to' ? `${name}-enter-active ${name}-enter-to`
    : stage === 'leave-from' ? `${name}-leave-from ${name}-leave-active`
    : stage === 'leave-to' ? `${name}-leave-active ${name}-leave-to`
    : '';
  const className = [child.props.className, extra].filter(Boolean).join(' ') || undefined;
  return cloneElement(child, { className });
}

/**
 * Vue <Transition> around a keyed child (default mode): when `tkey` changes the previous element
 * leaves while the new one enters; the leaving node stays in place and the new one is inserted after it.
 */
export function KeyedTransition({
  tkey,
  name,
  duration,
  render,
}: {
  tkey: string | number;
  name: string;
  duration: { enter: number; leave: number };
  render: (key: string | number) => ReactElement<{ className?: string }> | null;
}) {
  // Only the very first item renders without an enter animation (Vue: no `appear`).
  const [items, setItems] = useState<Array<{ k: string | number; appear: boolean }>>([{ k: tkey, appear: false }]);
  useEffect(() => {
    setItems((list) => (list.some((x) => x.k === tkey && list[list.length - 1] === x) ? list : [...list.filter((x) => x.k !== tkey), { k: tkey, appear: true }]));
  }, [tkey]);
  return (
    <>
      {items.map(({ k, appear }) => (
        <VTransition key={k} show={k === tkey} name={name} duration={duration} appear={appear} onAfterLeave={() => setItems((list) => list.filter((x) => x.k !== k || x.k === tkey))}>
          {render(k)}
        </VTransition>
      ))}
    </>
  );
}
