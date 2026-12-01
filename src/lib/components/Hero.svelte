<script lang="ts">
  import { onMount } from 'svelte';
  import { copy, waHref } from '$lib/content';
  import { getLang } from '$lib/lang';
  const t = $derived(copy[getLang()]);

  let canvas: HTMLCanvasElement;
  let hero: HTMLElement;

  // Two interlocking wireframe rings (a nod to wedding rings), the only 3D object on the page.
  onMount(() => {
    let cleanup = () => {};
    let gone = false;
    import('three').then((THREE) => {
      if (gone) return;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      cam.position.z = 7;
      const accent = getComputedStyle(canvas).getPropertyValue('--o').trim(); // rings follow the --o token
      const mat = new THREE.MeshBasicMaterial({ color: accent, wireframe: true, transparent: true, opacity: 0.75 });
      const g = new THREE.TorusGeometry(1, 0.16, 10, 56);
      const a = new THREE.Mesh(g, mat);
      const b = new THREE.Mesh(g, mat);
      a.position.x = -0.55;
      b.position.x = 0.55;
      b.rotation.y = Math.PI / 2;
      const grp = new THREE.Group();
      grp.add(a, b);
      scene.add(grp);

      const rs = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        r.setSize(w, h, false);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
        grp.scale.setScalar((Math.min(w, h * 1.4) / 520) * 1.5);
      };
      rs();

      let mx = 0, my = 0, vis = true;
      const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
      // Half a turn as the hero scrolls out of view.
      const spin = () => Math.min(Math.max(scrollY / hero.offsetHeight, 0), 1) * Math.PI;
      const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
      io.observe(canvas);
      const draw = (time: number) => {
        grp.rotation.y = time / 4000 + mx * 1.2 + (reduce ? 0 : spin());
        grp.rotation.x = 0.35 + my * 0.8;
        r.render(scene, cam);
      };

      // Reduced motion draws once, so a resize must redraw or the canvas goes blank.
      const onResize = () => { rs(); if (reduce) draw(0); };
      addEventListener('resize', onResize);
      addEventListener('pointermove', move);
      if (reduce) draw(0);
      else r.setAnimationLoop((time) => vis && draw(time));

      cleanup = () => {
        r.setAnimationLoop(null);
        removeEventListener('resize', onResize);
        removeEventListener('pointermove', move);
        io.disconnect();
        g.dispose();
        mat.dispose();
        r.dispose();
      };
    });
    return () => { gone = true; cleanup(); };
  });
</script>

<section class="hero" id="top" bind:this={hero}>
  <canvas bind:this={canvas} aria-hidden="true"></canvas>
  <h1><span class="l"><span>Made by</span></span><span class="l"><span>two<i>.</i></span></span></h1>
  <p class="sub">{t.sub} <b>#madebytwo</b></p>
  <a class="cta" href={waHref(t.whatsappMessage)} target="_blank" rel="noopener">{t.heroCta}</a>
</section>

<style>
  .hero {
    position: relative;
    min-height: 100svh;
    display: grid;
    place-content: center;
    justify-items: center;
    text-align: center;
    padding: 5.5rem 1.2rem 7.5rem;
    overflow: hidden;
  }
  /* Perspective floor grid */
  .hero::before {
    content: '';
    position: absolute;
    inset: auto -10% 0;
    height: 42%;
    background:
      repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px 48px),
      repeating-linear-gradient(0deg, var(--line) 0 1px, transparent 1px 32px);
    -webkit-mask: linear-gradient(transparent, #000 70%);
    mask: linear-gradient(transparent, #000 70%);
    transform: perspective(500px) rotateX(55deg);
    transform-origin: bottom;
    opacity: 0.8;
  }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 2; }
  /* 28svh cap keeps headline + subline + button above the fold on wide, short screens */
  h1 { position: relative; z-index: 1; font-size: clamp(4.5rem, min(19vw, 28svh), 17rem); }
  .l { display: block; overflow: hidden; padding: 0.06em 0.04em; }
  .l span { display: inline-block; }
  i { font-style: normal; color: var(--o); }
  .sub { position: relative; z-index: 3; margin-top: 1.5rem; max-width: 44ch; font-size: 1.25rem; }
  .sub b { color: var(--o-text); font-weight: 600; }
  .cta {
    position: relative;
    z-index: 3;
    margin-top: 1.5rem;
    padding: 0.9rem 1.8rem;
    border-radius: 999px;
    background: var(--o-text);
    color: var(--paper);
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
  }
  .cta:hover { background: var(--ink); }

  @media (prefers-reduced-motion: no-preference) {
    .l span { animation: rise 1.1s cubic-bezier(0.165, 0.84, 0.44, 1) both; }
    .l + .l span { animation-delay: 0.12s; }
  }
  @keyframes rise { from { transform: translateY(110%); } }
</style>
