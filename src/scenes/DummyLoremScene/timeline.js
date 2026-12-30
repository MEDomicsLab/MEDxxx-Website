import { gsap } from "gsap";
import content from "./content.json";
import { COLUMNS, EDGES, edgePath, handle, KINDS, LAYOUTS } from "./layouts.js";

const COLUMN_TIME = 0.4;
const RUN_TIME = 0.1 + (Math.max(...COLUMNS) + 1) * COLUMN_TIME;

export default function buildTimeline(svg) {
  const layout = LAYOUTS[svg.dataset.layout];
  const all = (part) => [...svg.querySelectorAll(`[data-part="${part}"]`)];
  const [cursor] = all("cursor");
  const [hand] = all("hand");
  const [press] = all("press");
  const [run] = all("run");
  const [progress] = all("progress");
  const [results] = all("results");
  const cards = all("card");
  const edges = all("edge");
  const rings = all("ring");
  const checks = all("check");
  const curve = all("curve");
  const area = all("area");
  const point = all("point");
  const figures = all("figure");

  gsap.set(cards, { autoAlpha: 0 });
  gsap.set(edges, {
    autoAlpha: 0,
    "--live": 0,
    attr: { d: (index) => edgePath(layout, EDGES[index]) },
  });
  gsap.set(cursor, { x: layout.start[0], y: layout.start[1], autoAlpha: 1 });
  gsap.set(hand, { transformOrigin: "0 0" });
  gsap.set(press, { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" });
  gsap.set(run, { transformOrigin: "50% 50%" });
  gsap.set(progress, { attr: { width: 0 }, autoAlpha: 0 });
  gsap.set(results, { y: layout.height - layout.panel.y + 12 });
  gsap.set(rings, { autoAlpha: 0 });
  gsap.set(checks, { autoAlpha: 0, scale: 0.3, transformOrigin: "50% 50%" });
  gsap.set(curve, { strokeDashoffset: 1 });
  gsap.set([...area, ...point, ...figures], { autoAlpha: 0 });

  const timeline = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });
  const move = ([x, y], duration) => timeline.to(cursor, { x, y, duration });

  timeline.to({}, { duration: 0.3 });

  content.nodes.forEach(({ kind }, index) => {
    const [cx, cy] = layout.chips[KINDS.indexOf(kind)];
    const [nx, ny] = layout.nodes[index];
    const grab = [cx + 20, cy + layout.chip.height / 2];
    const grip = [18, 16];
    move(grab, index ? 0.32 : 0.5)
      .to(hand, { scale: 0.85, duration: 0.07 })
      .set(cards[index], {
        x: grab[0] - grip[0] - nx,
        y: grab[1] - grip[1] - ny,
        scale: 0.92,
        transformOrigin: `${grip[0]}px ${grip[1]}px`,
      })
      .to(cards[index], { autoAlpha: 0.75, duration: 0.08 })
      .addLabel(`carry${index}`)
      .to(cursor, { x: nx + grip[0], y: ny + grip[1], duration: 0.42 }, `carry${index}`)
      .to(cards[index], { x: 0, y: 0, duration: 0.42 }, `carry${index}`)
      .to(cards[index], { autoAlpha: 1, scale: 1, duration: 0.14, ease: "back.out(2)" })
      .to(hand, { scale: 1, duration: 0.07 }, "<");
  });

  edges.forEach((edge, index) => {
    const from = handle(layout, EDGES[index][0], "out");
    const to = handle(layout, EDGES[index][1], "in");
    const end = { x: from[0], y: from[1] };
    const draw = () => edge.setAttribute("d", edgePath(layout, EDGES[index], [end.x, end.y]));
    move(from, 0.28)
      .to(hand, { scale: 0.85, duration: 0.07 })
      .set(edge, { autoAlpha: 1, "--live": 1 })
      .to(end, { x: to[0], y: to[1], duration: 0.36, onUpdate: draw })
      .to(cursor, { x: to[0], y: to[1], duration: 0.36 }, "<")
      .to(edge, { "--live": 0, duration: 0.2 })
      .to(hand, { scale: 1, duration: 0.07 }, "<");
  });

  move([layout.run[0] + 15, layout.run[1] + 16], 0.55)
    .to(hand, { scale: 0.82, duration: 0.07, ease: "power1.out" })
    .fromTo(
      press,
      { autoAlpha: 0.9, scale: 0.4 },
      { autoAlpha: 0, scale: 1.4, duration: 0.35, ease: "power1.out", immediateRender: false },
      "<"
    )
    .to(run, { scale: 0.88, duration: 0.08 }, "<")
    .to(hand, { scale: 1, duration: 0.1 })
    .to(run, { scale: 1, duration: 0.15 }, "<")
    .addLabel("run")
    .to(cursor, { x: layout.start[0], y: layout.start[1], autoAlpha: 0, duration: 0.6 }, "run")
    .set(progress, { autoAlpha: 1 }, "run")
    .to(
      progress,
      { attr: { width: layout.canvas.width }, duration: RUN_TIME, ease: "power1.inOut" },
      "run"
    )
    .to(edges, { "--live": 1, duration: 0.2 }, "run")
    .set(edges, { strokeDasharray: "5 4" }, "run")
    .to(edges, { strokeDashoffset: -18 * RUN_TIME, duration: RUN_TIME, ease: "none" }, "run");

  COLUMNS.forEach((column, index) => {
    const start = 0.1 + column * COLUMN_TIME;
    const end = `run+=${start + 0.38}`;
    timeline
      .to(rings[index], { autoAlpha: 1, duration: 0.12 }, `run+=${start}`)
      .to(rings[index], { autoAlpha: 0, duration: 0.15 }, end)
      .to(checks[index], { autoAlpha: 1, scale: 1, duration: 0.25, ease: "back.out(3)" }, end);
  });

  return timeline
    .addLabel("done", `run+=${RUN_TIME + 0.05}`)
    .set(edges, { strokeDasharray: "none" }, "done")
    .to(edges, { "--live": 0, duration: 0.3 }, "done")
    .to(progress, { autoAlpha: 0, duration: 0.25 }, "done")
    .to(results, { y: 0, duration: 0.6, ease: "power3.out" }, "done+=0.05")
    .to(curve, { strokeDashoffset: 0, duration: 1, ease: "power1.inOut" }, "done+=0.5")
    .to(figures, { autoAlpha: 1, duration: 0.35, stagger: 0.18, ease: "power1.out" }, "done+=0.75")
    .to(area, { autoAlpha: 1, duration: 0.6 }, "done+=0.95")
    .to(point, { autoAlpha: 1, duration: 0.2 }, "done+=1.35");
}
