import { useId } from "react";
import { cx } from "../../lib/cx.js";
import useSceneTimeline from "../../lib/useSceneTimeline.js";
import content from "./content.json";
import Glyph from "./Glyph.jsx";
import { EDGES, edgePath, handleOffset, KINDS, LAYOUTS, nodeHeight } from "./layouts.js";
import styles from "./DummyLoremScene.module.css";
import Results from "./Results.jsx";
import buildTimeline from "./timeline.js";

function Palette({ layout }) {
  const { rail, chip, chips } = layout;
  return (
    <>
      <rect className={styles.rail} width={rail.width} height={rail.height} />
      <path
        className={styles.line}
        d={layout.across ? `M${rail.width} 0V${rail.height}` : `M0 ${rail.height}H${rail.width}`}
      />
      {layout.across && (
        <text x="12" y="24" fontSize="11" className={styles.bold}>
          {content.palette}
        </text>
      )}
      {KINDS.map((kind, index) => (
        <g key={kind} transform={`translate(${chips[index].join(" ")})`}>
          <rect className={styles.surface} width={chip.width} height={chip.height} rx="4" />
          <Glyph kind={kind} x={chip.icon} y={(chip.height - 16) / 2} scale={0.8} />
          <text x={chip.text} y={chip.height / 2 + 3.5} fontSize={chip.size}>
            {content.kinds[kind]}
          </text>
        </g>
      ))}
    </>
  );
}

function Card({ node, index, layout }) {
  const width = layout.nodeWidth;
  const height = nodeHeight(index);
  const [inX, inY] = handleOffset(layout, index, "in");
  const [outX, outY] = handleOffset(layout, index, "out");
  const first = index === 0;
  const last = index === content.nodes.length - 1;
  return (
    <g transform={`translate(${layout.nodes[index].join(" ")})`}>
      <g data-part="card">
        <rect className={styles.shadow} x="1" y="2" width={width} height={height} rx="4" />
        <rect className={styles.node} width={width} height={height} rx="4" />
        <Glyph kind={node.kind} x={9} y={12} />
        <text x="37" y="18" fontSize="10" className={styles.muted}>
          {content.kinds[node.kind]}
        </text>
        <text x="37" y="33" fontSize="10.5">
          {content.idLabel} <tspan className={styles.semibold}>{node.id}</tspan>
        </text>
        <path className={styles.tool} d={`M${width - 14} 9l6 6m0-6-6 6`} />
        {!last && <path className={styles.tool} d={`M${width - 13} 27v7l6-3.5Z`} />}
        {node.field && (
          <>
            <rect className={styles.surface} x="8" y="46" width={width - 16} height="24" rx="3" />
            <text x="15" y="62" fontSize="10">
              {node.field}
            </text>
            {!last && <path className={styles.tool} d={`M${width - 20} 56l4 4 4-4`} />}
          </>
        )}
        {!first && <circle className={styles.handle} cx={inX} cy={inY} r="3.5" />}
        {!last && <circle className={styles.handle} cx={outX} cy={outY} r="3.5" />}
        <rect
          data-part="ring"
          className={styles.ring}
          x="-3"
          y="-3"
          width={width + 6}
          height={height + 6}
          rx="6"
          opacity="0"
        />
        <g transform={`translate(${width - 2} -2)`}>
          <g data-part="check" className={styles.check}>
            <circle r="7" />
            <path d="M-3 0l2 2 4-4" />
          </g>
        </g>
      </g>
    </g>
  );
}

function Drawing({ name }) {
  const layout = LAYOUTS[name];
  const { width, height, canvas, run } = layout;
  const id = useId().replaceAll(":", "");
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cx(styles.drawing, styles[name])}
      data-layout={name}
      aria-hidden="true"
    >
      <defs>
        <pattern id={`${id}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle className={styles.dot} cx="1" cy="1" r="0.9" />
        </pattern>
      </defs>
      <rect className={styles.canvas} width={width} height={height} />
      <rect {...canvas} fill={`url(#${id}-dots)`} />
      <rect
        data-part="progress"
        className={styles.progress}
        x={canvas.x}
        y={canvas.y}
        width={canvas.width}
        height="3"
        opacity="0"
      />
      <Palette layout={layout} />
      {layout.zones.map((zone, index) => (
        <g key={content.zones[index]} className={styles.zone}>
          <rect {...zone} rx="8" />
          <text x={zone.x + 10} y={layout.captions[index]} fontSize="10.5">
            {content.zones[index]}
          </text>
        </g>
      ))}
      <g transform={`translate(${run.join(" ")})`}>
        <g data-part="run" className={styles.run}>
          <rect width="28" height="28" rx="6" />
          <path d="M11 8.5v11l9-5.5Z" />
        </g>
      </g>
      {EDGES.map((edge) => (
        <path
          key={edge.join("-")}
          data-part="edge"
          className={styles.edge}
          d={edgePath(layout, edge)}
        />
      ))}
      {content.nodes.map((node, index) => (
        <Card key={node.id} node={node} index={index} layout={layout} />
      ))}
      <Results layout={layout} />
      <g data-part="cursor" opacity="0">
        <path
          data-part="hand"
          className={styles.cursor}
          d="M0 0v17l4.6-4.2 3.2 7 3-1.3-3.2-6.8H14Z"
        />
        <circle data-part="press" className={styles.press} r="9" opacity="0" />
      </g>
    </svg>
  );
}

export default function DummyLoremScene() {
  const root = useSceneTimeline(buildTimeline);
  return (
    <div ref={root}>
      <Drawing name="wide" />
      <Drawing name="compact" />
    </div>
  );
}
