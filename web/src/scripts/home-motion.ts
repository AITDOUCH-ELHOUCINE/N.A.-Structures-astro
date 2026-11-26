function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function setupReveal() {
  const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!nodes.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
  );

  nodes.forEach((n) => io.observe(n));
}

function setupParallax() {
  if (prefersReducedMotion()) return;

  const layers = Array.from(
    document.querySelectorAll<HTMLElement>("[data-parallax]"),
  );
  if (!layers.length) return;

  let ticking = false;

  const update = () => {
    const vh = window.innerHeight;
    for (const layer of layers) {
      const speed = Number(layer.dataset.parallax || "0.2");
      const rect = layer.getBoundingClientRect();
      const progress = (vh / 2 - (rect.top + rect.height / 2)) / vh;
      layer.style.transform = `translate3d(0, ${progress * speed * 120}px, 0)`;
    }
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

function setupStickyGallery() {
  if (prefersReducedMotion()) return;
  const stage = document.querySelector<HTMLElement>("[data-sticky-gallery]");
  if (!stage) return;
  const frames = Array.from(
    stage.querySelectorAll<HTMLElement>("[data-sticky-frame]"),
  );
  const dots = Array.from(
    stage.querySelectorAll<HTMLElement>("[data-dot]"),
  );
  if (frames.length < 2) return;

  const onScroll = () => {
    const rect = stage.getBoundingClientRect();
    const total = Math.max(rect.height - window.innerHeight, 1);
    const scrolled = Math.min(Math.max(-rect.top, 0), total);
    const t = scrolled / total;
    const index = Math.min(
      frames.length - 1,
      Math.floor(t * frames.length),
    );
    frames.forEach((frame, i) => {
      frame.classList.toggle("is-active", i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-on", i === index);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

setupReveal();
setupParallax();
setupStickyGallery();
