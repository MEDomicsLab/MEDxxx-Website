import { useRef } from "react";
import { gsap } from "gsap";
import useIsoLayoutEffect from "./useIsoLayoutEffect.js";

export default function useSceneTimeline(build) {
  const root = useRef(null);

  useIsoLayoutEffect(() => {
    const scene = root.current;
    if (!scene) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let drawing = null;
    let context = null;
    let timeline = null;
    let inView = false;

    const sync = () => {
      const visible = [...scene.querySelectorAll("[data-layout]")].find(
        (node) => node.getClientRects().length
      );
      const next = reduced.matches ? null : (visible ?? null);
      if (next === drawing) return;
      context?.revert();
      context = null;
      timeline = null;
      drawing = next;
      if (!drawing) return;
      context = gsap.context(() => {
        timeline = build(drawing);
      }, drawing);
      if (inView) timeline.play();
    };

    sync();
    const resize = new ResizeObserver(sync);
    const view = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) timeline?.play();
        else timeline?.pause(0);
      },
      { threshold: 0.35 }
    );
    resize.observe(scene);
    view.observe(scene);
    reduced.addEventListener("change", sync);
    return () => {
      resize.disconnect();
      view.disconnect();
      reduced.removeEventListener("change", sync);
      context?.revert();
    };
  }, [build]);

  return root;
}
