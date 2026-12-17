'use client';

// NuxtLink equivalent. Internal links run the site's page transition (overlay wipe) before routing.
// Active classes match the original router config: `-active -exact-active` + aria-current="page".
// The className prop is frozen after first render and active state is toggled via classList, because
// StringTune adds its own classes (e.g. -splitted, -inview) to split links and React must not wipe them.
import { usePathname, useRouter } from 'next/navigation';
import { AnchorHTMLAttributes, forwardRef, MouseEvent, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useApp } from './AppShell';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const TLink = forwardRef<HTMLAnchorElement, Props>(function TLink({ href, className, onClick, children, ...rest }, ref) {
  const pathname = usePathname();
  const router = useRouter();
  const { navigate } = useApp();
  const el = useRef<HTMLAnchorElement>(null);
  useImperativeHandle(ref, () => el.current as HTMLAnchorElement);
  const isActive = pathname === href;
  const [initial] = useState(() => ({
    className: [isActive ? '-active -exact-active' : '', className || ''].filter(Boolean).join(' '),
    current: isActive,
  }));

  useEffect(() => {
    const a = el.current;
    if (!a) return;
    a.classList.toggle('-active', isActive);
    a.classList.toggle('-exact-active', isActive);
    if (isActive) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }, [isActive]);

  useEffect(() => {
    if (href.startsWith('/')) router.prefetch(href);
  }, [href, router]);

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (!href.startsWith('/')) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <a ref={el} href={href} className={initial.className || undefined} aria-current={initial.current ? 'page' : undefined} onClick={handle} {...rest}>
      {children}
    </a>
  );
});

export default TLink;
