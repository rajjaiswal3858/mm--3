'use client';

// Port of BaseVideo.vue (scope data-v-32fe59fd): muted looping video that lazy-loads its source and
// plays only while ≥25% visible (IntersectionObserver), unloading itself after unmount.
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { sc, Scope } from '../base/Base';

type Props = {
  src: string;
  fit?: boolean;
  lazy?: boolean;
  active?: boolean;
  playOnce?: boolean;
  autoplay?: boolean;
  framed?: boolean;
  scope?: Scope;
  onLoaded?: (e: { video: HTMLVideoElement | null }) => void;
  onEnded?: (e: { video: HTMLVideoElement | null }) => void;
  [attr: `string${string}`]: string | undefined;
};

export type BaseVideoHandle = { play(): void; pause(): void; load(): void; el: HTMLVideoElement | null };

let videoIds = 1;
const V = { 'data-v-32fe59fd': '' };

const BaseVideo = forwardRef<BaseVideoHandle, Props>(function BaseVideo(
  { src, fit = false, lazy = true, active = true, playOnce = false, autoplay = false, framed = false, scope, onLoaded, onEnded, ...rest },
  ref,
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const props = useRef({ src, lazy, active, playOnce, autoplay, framed, onLoaded, onEnded });
  props.current = { src, lazy, active, playOnce, autoplay, framed, onLoaded, onEnded };
  const st = useRef({ loadedSrc: false, canPlay: false, inView: false, pending: false, emittedLoaded: false, observer: null as IntersectionObserver | null });
  const api = useRef<{ load(): void; update(): void; play(): Promise<void>; pause(): void } | null>(null);

  if (!api.current) {
    const play = async () => {
      try { await videoRef.current?.play(); } catch { /* autoplay blocked */ }
    };
    const pause = () => {
      const v = videoRef.current;
      if (v && !v.paused) v.pause();
    };
    const onCanPlay = () => {
      const s = st.current, p = props.current;
      s.canPlay = true;
      if (p.autoplay) { play(); s.pending = false; }
      if ((p.active && s.inView) || s.pending) { play(); s.pending = false; }
      if (!s.emittedLoaded) { p.onLoaded?.({ video: videoRef.current }); s.emittedLoaded = true; }
    };
    const onEndedEv = () => props.current.onEnded?.({ video: videoRef.current });
    const load = () => {
      const v = videoRef.current, s = st.current;
      if (s.loadedSrc || !v) return;
      v.addEventListener('canplaythrough', onCanPlay);
      v.addEventListener('ended', onEndedEv);
      v.src = props.current.src;
      v.load();
      s.loadedSrc = true;
    };
    const update = () => {
      const s = st.current, p = props.current;
      if (p.autoplay) { play(); s.pending = false; return; }
      if (!s.inView || !p.active) { pause(); s.pending = false; return; }
      if (!s.loadedSrc) load();
      if (s.canPlay || (videoRef.current && videoRef.current.readyState >= 3)) { play(); s.pending = false; }
      else s.pending = true;
    };
    const unload = () => {
      const v = videoRef.current, s = st.current;
      if (!v) return;
      v.removeEventListener('canplaythrough', onCanPlay);
      v.removeEventListener('ended', onEndedEv);
      if (!v.paused) v.pause();
      v.removeAttribute('src');
      try { v.load(); } catch { /* noop */ }
      s.canPlay = false; s.loadedSrc = false; s.emittedLoaded = false;
    };
    api.current = Object.assign({ load, update, play, pause }, { unload });
  }

  useImperativeHandle(ref, () => ({
    play: () => { api.current!.load(); api.current!.play(); },
    pause: () => api.current!.pause(),
    load: () => api.current!.load(),
    get el() { return videoRef.current; },
  }));

  useEffect(() => {
    const v = videoRef.current, s = st.current, a = api.current as unknown as { load(): void; update(): void; unload(): void };
    const id = String(videoIds++);
    let framedTimer = 0;
    if (v) {
      v.setAttribute('data-video-id', id);
      v.muted = true;
      v.preload = lazy ? 'none' : 'metadata';
      v.loop = !playOnce;
      if (framed) {
        framedTimer = window.setTimeout(() => {
          document.querySelectorAll<HTMLVideoElement>(`[data-video-id="${id}"]`).forEach((el) => {
            try { el.src = props.current.src; el.load(); el.play(); } catch { /* noop */ }
          });
        }, 2200);
      }
      if (!autoplay && wrapRef.current) {
        if ('IntersectionObserver' in window) {
          s.observer = new IntersectionObserver((entries) => {
            const e = entries[0];
            if (!e) return;
            s.inView = e.isIntersecting;
            if (s.inView && props.current.lazy && !s.loadedSrc) a.load();
            a.update();
          }, { threshold: 0.25 });
          s.observer.observe(wrapRef.current);
        } else { s.inView = true; a.update(); }
      }
      if (!lazy) a.load();
    }
    return () => {
      clearTimeout(framedTimer);
      s.observer?.disconnect();
      s.observer = null;
      setTimeout(() => a.unload(), 500);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // watch(active) / watch(playOnce)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (active && !st.current.loadedSrc) api.current!.load();
    api.current!.update();
  }, [active]);
  useEffect(() => { if (videoRef.current) videoRef.current.loop = !playOnce; }, [playOnce]);

  return (
    <div ref={wrapRef} className={fit ? 'video-wrap -fit' : 'video-wrap'} {...(rest as Record<string, unknown>)} {...sc(scope)} {...V}>
      <video ref={videoRef} muted playsInline loop={!playOnce} autoPlay={autoplay} preload={lazy ? 'metadata' : 'auto'} {...V} />
    </div>
  );
});

export default BaseVideo;
