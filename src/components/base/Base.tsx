// Small structural components from the original (BaseImage.vue, GridRow.vue, GridContent.vue, BaseIcon.vue).
// `scope` is the parent component's Vue scope id (e.g. "data-v-6c6a6d99"): single-root child
// components inherit it in Vue, and the original scoped CSS relies on that.
'use client';

import { CSSProperties, HTMLAttributes, ReactNode, useEffect, useState } from 'react';

export type Scope = string | string[] | undefined;
export const sc = (scope: Scope): Record<string, string> => {
  const list = Array.isArray(scope) ? scope : scope ? [scope] : [];
  return Object.fromEntries(list.map((s) => [s.startsWith('data-v-') ? s : `data-v-${s}`, '']));
};

type ImgProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  src: string;
  alt?: string;
  fit?: boolean;
  nolazy?: boolean;
  scope?: Scope;
  [attr: `string${string}`]: string | undefined;
  decoding?: string;
};

/** <figure> with a lazily loaded image (StringTune `string="lazy"`). */
export function BaseImage({ src, alt = '', fit, nolazy, scope, className, ...rest }: ImgProps) {
  const cls = [className, fit ? '-fit' : ''].filter(Boolean).join(' ');
  return (
    <figure className={cls} {...sc(scope)} data-v-ec47b9e2="" {...(rest as Record<string, unknown>)}>
      {nolazy ? <img src={src} alt={alt} data-v-ec47b9e2="" /> : <img string="lazy" string-lazy={src} alt={alt} data-v-ec47b9e2="" />}
    </figure>
  );
}

/** <div class="-w"> grid row with page margins. */
export function GridRow({ scope, id, className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { scope?: Scope; [attr: `string${string}`]: string | undefined }) {
  return (
    <div className={['-w', className].filter(Boolean).join(' ')} id={id} {...sc(scope)} data-v-e764b164="" {...(rest as Record<string, unknown>)}>
      {children}
    </div>
  );
}

/**
 * <div class="-gc"> grid; --columns is `cols` on desktop (>=1024px) and `mcols` below, applied after
 * mount like the original (SSR renders 1).
 */
export function GridContent({ scope, cols = '1', mcols = '1', rows = '1', className, style, children, ...rest }: HTMLAttributes<HTMLDivElement> & { scope?: Scope; cols?: string; mcols?: string; rows?: string; [attr: `string${string}`]: string | undefined }) {
  const [columns, setColumns] = useState('1');
  useEffect(() => {
    const update = () => setColumns(window.innerWidth >= 1024 ? cols : mcols);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [cols, mcols]);
  return (
    <div className={['-gc', className].filter(Boolean).join(' ')} style={{ '--columns': columns, '--rows': rows, ...style } as CSSProperties} {...sc(scope)} data-v-3a044df5="" {...(rest as Record<string, unknown>)}>
      {children}
    </div>
  );
}

export function BaseIcon({ src, scope, className }: { src: string; scope?: Scope; className?: string }) {
  return (
    <svg className={className} {...sc(scope)}>
      <use href={`#${src}`} />
    </svg>
  );
}

export function Frag({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
