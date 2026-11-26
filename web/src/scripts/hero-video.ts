// The hero video is ~6 MB: load it only where it is welcome. Everyone else keeps the poster image.
const v = document.querySelector<HTMLVideoElement>(".hero__video[data-src]");
if (v) {
  const conn = (navigator as any).connection;
  const skip =
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    matchMedia("(max-width: 767px)").matches ||
    conn?.saveData === true ||
    /(^|-)2g$/.test(conn?.effectiveType ?? "");
  if (!skip) {
    v.src = v.dataset.src!;
    v.play().catch(() => {});
  }
}
