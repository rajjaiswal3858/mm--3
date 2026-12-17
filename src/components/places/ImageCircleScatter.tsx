'use client';

// Port of ImageCircleScatter.vue (scope data-v-15ee1313): container + WebGL2 canvas hosting the
// particle scatter engine. Progress arrives on the global bus as "progress-change" (like the original).
import { CSSProperties, useEffect, useRef } from 'react';
import { bus } from '@/lib/bus';
import { sc, Scope } from '../base/Base';
import { createScatterEngine, scatterDefaults } from './scatterEngine';

type Handlers = Partial<Record<'onstart' | 'onappear' | 'onend' | 'onprogress' | 'onlayerschange' | 'onstatechange' | 'onscrolltoauto' | 'onautotoscroll', (payload: any) => void>>;

type Props = {
  options: Record<string, unknown>;
  handlers?: Handlers;
  scope?: Scope;
  [attr: `string${string}`]: string | undefined;
};

const V = { 'data-v-15ee1313': '' };

export default function ImageCircleScatter({ options, handlers, scope, ...rest }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;
  const engine = useRef<{ props: Record<string, any>; api: ReturnType<typeof createScatterEngine> } | null>(null);

  useEffect(() => {
    const props = { ...scatterDefaults(), ...options };
    const api = createScatterEngine(props, (name, payload) => handlersRef.current?.[name as keyof Handlers]?.(payload), bus);
    engine.current = { props, api };
    api.mount(containerRef.current!, canvasRef.current!);
    return () => {
      api.unmount();
      engine.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reactive prop updates (e.g. particle budget switching on mobile).
  useEffect(() => {
    const e = engine.current;
    if (!e) return;
    Object.assign(e.props, options);
    e.api.update();
  });

  const background = (options.background as string | undefined) ?? 'transparent';
  const height = options.height as number | undefined;
  return (
    <div
      ref={containerRef}
      className="scatter-container"
      style={{ '--v70bc81ea': background, ...(height !== undefined ? { height: height + 'px' } : null) } as CSSProperties}
      {...(rest as Record<string, unknown>)}
      {...sc(scope)}
      {...V}
    >
      <canvas ref={canvasRef} className="webgl-canvas" {...V} />
    </div>
  );
}
