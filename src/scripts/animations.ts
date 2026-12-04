/**
 * GSAP animation engine. Fully driven by HTML data-attributes + SITE.animations
 * (src/data/site.ts) so content editors never need to touch this file.
 *
 *   data-anim="up|down|left|right|fade|zoom|clip"   reveal one element on scroll
 *   data-delay="0.2"                                 extra delay (seconds)
 *   data-stagger                                     reveal direct children one by one
 *   data-split                                       headline word-by-word mask reveal
 *   data-count                                       count up numbers like "250K+"
 *   data-parallax="0.15"                             image drifts while scrolling
 *   data-magnetic                                    button gently follows cursor
 *   data-float                                       slow endless bobbing
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface AnimConfig {
  enabled: boolean;
  scrollProgressBar: boolean;
  smartHeader: boolean;
  parallaxImages: boolean;
  magneticButtons: boolean;
  countUpStats: boolean;
  duration: number;
  stagger: number;
  distance: number;
  ease: string;
  triggerStart: string;
}

export function initAnimations(cfg: AnimConfig) {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!cfg.enabled || reduced) {
    root.classList.remove('anim-ready');
    return;
  }

  try {
    gsap.registerPlugin(ScrollTrigger);
    root.classList.add('anim-running'); // disables the CSS failsafe
    const once = { start: cfg.triggerStart, once: true };
    const all = <T extends Element = HTMLElement>(sel: string) =>
      Array.from(document.querySelectorAll<T>(sel));

    const from = (dir: string | undefined) => {
      const d = cfg.distance;
      switch (dir) {
        case 'down': return { y: -d };
        case 'left': return { x: d * 1.5 };
        case 'right': return { x: -d * 1.5 };
        case 'zoom': return { scale: 0.92 };
        case 'clip': return { clipPath: 'inset(0 100% 0 0)', opacity: 1 };
        case 'fade': return {};
        default: return { y: d };
      }
    };

    // ── Single-element reveals ───────────────────────────────────────────
    all('[data-anim]').forEach((el) => {
      const dir = el.dataset.anim;
      const delay = parseFloat(el.dataset.delay || '0');
      gsap.fromTo(
        el,
        { opacity: 0, ...from(dir) },
        {
          opacity: 1, x: 0, y: 0, scale: 1,
          ...(dir === 'clip' ? { clipPath: 'inset(0 0% 0 0)' } : {}),
          duration: cfg.duration, ease: cfg.ease, delay, clearProps: 'transform,clipPath',
          scrollTrigger: { trigger: el, ...once },
        },
      );
    });

    // ── Staggered groups ─────────────────────────────────────────────────
    all('[data-stagger]').forEach((group) => {
      const kids = Array.from(group.children) as HTMLElement[];
      gsap.fromTo(
        kids,
        { opacity: 0, y: cfg.distance, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: cfg.duration, ease: cfg.ease,
          stagger: cfg.stagger, clearProps: 'transform',
          scrollTrigger: { trigger: group, ...once },
        },
      );
    });

    // ── Headline word-by-word mask reveal ────────────────────────────────
    all('[data-split]').forEach((el) => {
      const words: HTMLElement[] = [];
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            (child.textContent || '').split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) return frag.append(' ');
              const mask = document.createElement('span');
              mask.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em';
              const inner = document.createElement('span');
              inner.style.display = 'inline-block';
              inner.textContent = part;
              mask.append(inner);
              words.push(inner);
              frag.append(mask);
            });
            child.replaceWith(frag);
          } else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
        });
      };
      el.setAttribute('aria-label', el.textContent?.trim() || '');
      walk(el);
      el.style.visibility = 'visible';
      gsap.fromTo(
        words,
        { yPercent: 110, rotate: 4 },
        {
          yPercent: 0, rotate: 0, duration: cfg.duration * 1.1, ease: 'power4.out',
          stagger: 0.06, delay: parseFloat(el.dataset.delay || '0'),
          scrollTrigger: { trigger: el, ...once },
        },
      );
    });

    // ── Count-up numbers ("250K+", "12+", "$5.40") ───────────────────────
    if (cfg.countUpStats) {
      all('[data-count]').forEach((el) => {
        const text = el.textContent?.trim() || '';
        const m = text.match(/^(\D*)([\d.,]+)(.*)$/);
        if (!m) return;
        const [, prefix, numStr, suffix] = m;
        const target = parseFloat(numStr.replace(/,/g, ''));
        const decimals = (numStr.split('.')[1] || '').length;
        const state = { v: 0 };
        el.textContent = `${prefix}0${suffix}`;
        gsap.to(state, {
          v: target, duration: 1.8, ease: 'power2.out',
          onUpdate: () => (el.textContent = `${prefix}${state.v.toFixed(decimals)}${suffix}`),
          onComplete: () => (el.textContent = text),
          scrollTrigger: { trigger: el, ...once },
        });
      });
    }

    // ── Parallax images ──────────────────────────────────────────────────
    if (cfg.parallaxImages) {
      all('[data-parallax]').forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || '0.12');
        const parent = el.parentElement;
        if (parent) parent.style.overflow = 'hidden';
        gsap.fromTo(
          el,
          { yPercent: -amount * 100, scale: 1 + amount * 2 },
          {
            yPercent: amount * 100, ease: 'none',
            scrollTrigger: { trigger: parent || el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });
    }

    // ── Floating elements ────────────────────────────────────────────────
    all('[data-float]').forEach((el, i) => {
      gsap.to(el, { y: -8, duration: 2.4 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });

    // ── Magnetic buttons (fine pointers only) ────────────────────────────
    if (cfg.magneticButtons && window.matchMedia('(pointer: fine)').matches) {
      all('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
        el.addEventListener('pointermove', (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
        });
        el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
      });
    }

    // ── Scroll progress bar ──────────────────────────────────────────────
    const bar = document.getElementById('scroll-progress');
    if (bar && cfg.scrollProgressBar) {
      gsap.to(bar, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      });
    } else bar?.remove();

    // ── Smart header: hide on scroll down, show on scroll up ─────────────
    const header = document.querySelector<HTMLElement>('header');
    if (header && cfg.smartHeader) {
      const show = gsap.to(header, { yPercent: -100, paused: true, duration: 0.35, ease: 'power2.inOut' });
      ScrollTrigger.create({
        start: 'top -160',
        end: 'max',
        onUpdate: (self) => {
          if (document.body.style.overflow === 'hidden') return; // mobile menu open
          self.direction === 1 ? show.play() : show.reverse();
        },
      });
      ScrollTrigger.create({ start: 0, end: 160, onToggle: (s) => s.isActive && show.reverse() });
    }

    // Images load late and shift layout – keep trigger positions accurate.
    window.addEventListener('load', () => ScrollTrigger.refresh());
  } catch (err) {
    console.error('Animation init failed; showing static content.', err);
    root.classList.remove('anim-ready');
    gsap.killTweensOf('*');
    document.querySelectorAll<HTMLElement>('[data-split]').forEach((e) => (e.style.visibility = 'visible'));
  }
}
