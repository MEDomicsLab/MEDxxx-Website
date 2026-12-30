import content from "./content.json";
import styles from "./DummyLoremScene.module.css";

const { actions, closing, matrix, notes, plot, runs, summary, table, tabs } = content;

const CURVE = [
  [0, 0],
  [0.001, 0.267],
  [0.003, 0.357],
  [0.006, 0.425],
  [0.01, 0.48],
  [0.015, 0.527],
  [0.02, 0.561],
  [0.03, 0.612],
  [0.04, 0.649],
  [0.05, 0.678],
  [0.065, 0.712],
  [0.08, 0.739],
  [0.1, 0.768],
  [0.125, 0.797],
  [0.15, 0.821],
  [0.175, 0.84],
  [0.2, 0.856],
  [0.25, 0.883],
  [0.3, 0.903],
  [0.35, 0.92],
  [0.4, 0.934],
  [0.5, 0.955],
  [0.6, 0.97],
  [0.7, 0.982],
  [0.8, 0.99],
  [0.9, 0.996],
  [0.95, 0.998],
  [1, 1],
];
const POINT = [0.15, 0.825];

const curvePath = (x, y, size) =>
  CURVE.map(
    ([u, v], index) =>
      `${index ? "L" : "M"}${(x + u * size).toFixed(1)} ${(y + size - v * size).toFixed(1)}`
  ).join("");

function Plot({ x, y, size, detailed }) {
  const line = curvePath(x, y, size);
  return (
    <>
      <rect className={styles.alternate} x={x} y={y} width={size} height={size} />
      {detailed &&
        [0.25, 0.5, 0.75].map((ratio) => (
          <path
            key={ratio}
            className={styles.line}
            d={`M${x + ratio * size} ${y}v${size}M${x} ${y + ratio * size}h${size}`}
          />
        ))}
      <path className={styles.diagonal} d={`M${x} ${y + size}L${x + size} ${y}`} />
      <path
        data-part="area"
        className={styles.area}
        d={`${line}L${x + size} ${y + size}L${x} ${y + size}Z`}
      />
      <path data-part="curve" className={styles.curve} pathLength="1" d={line} />
      <circle
        data-part="point"
        className={styles.point}
        cx={x + POINT[0] * size}
        cy={y + size - POINT[1] * size}
        r="3.5"
      />
      <g fontSize="9" className={styles.muted}>
        {(detailed ? [0, 0.5, 1] : [0, 1]).map((tick) => (
          <text key={tick} x={x + tick * size} y={y + size + 12} textAnchor="middle">
            {tick}
          </text>
        ))}
        {(detailed ? [0.5, 1] : [1]).map((tick) => (
          <text key={tick} x={x - 5} y={y + size - tick * size + 3} textAnchor="end">
            {tick}
          </text>
        ))}
      </g>
    </>
  );
}

function Actions({ layout, y }) {
  const { save, generate, height, size } = layout.action;
  const left = layout.panel.width - 14 - save - generate;
  const unit = size / 10;
  const buttons = [
    { label: actions.save, x: left, width: save, icon: "M0 0h7l3 3v7H0ZM2 0v3h4.5V0M2 10V6h6v4" },
    {
      label: actions.generate,
      x: left + save + 6,
      width: generate,
      icon: "M3 1.5 0 5l3 3.5M7 1.5 10 5 7 8.5M5.8.5 4.2 9.5",
    },
  ];
  return buttons.map(({ label, x, width, icon }) => (
    <g key={label} className={styles.action} transform={`translate(${x} ${y - height / 2})`}>
      <rect width={width} height={height} rx="5" />
      <text x={(width - size - 6) / 2} y={height / 2 + size * 0.36} fontSize={size}>
        {label}
      </text>
      <path
        d={icon}
        transform={`translate(${width - size - 8} ${(height - size) / 2}) scale(${unit})`}
      />
    </g>
  ));
}

function FoldedRuns({ layout }) {
  const { y, row, size } = layout.folded;
  const middle = row / 2;
  return runs.slice(1).map(({ name, model }, index) => (
    <g key={name} transform={`translate(0 ${y + index * row})`}>
      <path className={styles.line} d={`M0 0H${layout.panel.width}`} />
      <path className={styles.chevron} d={`M14 ${middle - 4}l4 4-4 4`} />
      <text x="28" y={middle + size / 3} fontSize={size} className={styles.bold}>
        {name}
        <tspan dx="6" fontSize={size - 1.5} className={styles.aside}>
          {model}
        </tspan>
      </text>
      <Actions layout={layout} y={middle} />
    </g>
  ));
}

function Table() {
  return (
    <g data-part="figure" transform="translate(240 46)">
      <rect className={styles.alternate} width="436" height="22" />
      <rect className={styles.surface} y="22" width="436" height="24" />
      <text x="8" y="15" fontSize="9.5" className={styles.bold}>
        {table.head}
      </text>
      <text x="8" y="38" fontSize="10">
        {table.row}
      </text>
      {table.metrics.map(([name, value], index) => (
        <g key={name} textAnchor="middle" transform={`translate(${150 + index * 44} 0)`}>
          <text y="15" fontSize="9.5" className={styles.bold}>
            {name}
          </text>
          <text y="38" fontSize="10" className={name === table.strong ? styles.bold : undefined}>
            {value}
          </text>
        </g>
      ))}
    </g>
  );
}

function Matrix() {
  return (
    <g data-part="figure" transform="translate(240 108)">
      <text fontSize="10" className={styles.semibold}>
        {matrix.title}
      </text>
      {matrix.cells.flatMap((cells, row) =>
        cells.map((value, column) => {
          const shade = matrix.shades[row][column];
          return (
            <g key={value} transform={`translate(${62 + column * 46} ${12 + row * 46})`}>
              <rect className={styles.cell} width="46" height="46" fillOpacity={shade} />
              <text
                x="23"
                y="27"
                fontSize="11"
                textAnchor="middle"
                className={shade > 0.5 ? styles.reversed : styles.semibold}
              >
                {value}
              </text>
            </g>
          );
        })
      )}
      <g fontSize="9" className={styles.muted}>
        {matrix.rows.map((label, index) => (
          <text key={label} x="56" y={39 + index * 46} textAnchor="end">
            {label}
          </text>
        ))}
        {matrix.columns.map((label, index) => (
          <text key={label} x={85 + index * 46} y="116" textAnchor="middle">
            {label}
          </text>
        ))}
      </g>
      <g fontSize="10">
        {notes.map(({ label, value }, index) => (
          <text key={label} x="186" y={34 + index * 20}>
            {label} {value && <tspan className={styles.bold}>{value}</tspan>}
          </text>
        ))}
        <text x="186" y={34 + notes.length * 20} className={styles.muted}>
          {closing}
        </text>
      </g>
    </g>
  );
}

function Detailed({ layout }) {
  return (
    <>
      <path className={styles.chevron} d="M12 15l4 4 4-4" />
      <text x="28" y="22" fontSize="12" className={styles.bold}>
        {runs[0].name}
      </text>
      {tabs.map((tab, index) => {
        const selected = index === tabs.length - 1;
        return (
          <g
            key={tab}
            className={selected ? styles.tab : undefined}
            transform={`translate(${110 + index * 70} 6)`}
          >
            <rect className={styles.surface} width="66" height="22" rx="4" />
            <text x="33" y="15" fontSize="10" textAnchor="middle">
              {tab}
            </text>
          </g>
        );
      })}
      <Actions layout={layout} y={17} />
      <path className={styles.line} d={`M0 34H${layout.panel.width}`} />
      <text x="34" y="50" fontSize="10" className={styles.semibold}>
        {plot.title}
      </text>
      <Plot x={46} y={60} size={142} detailed />
      <text x="117" y="228" fontSize="9.5" textAnchor="middle" className={styles.muted}>
        {plot.x}
      </text>
      <text
        transform="translate(18 131) rotate(-90)"
        fontSize="9.5"
        textAnchor="middle"
        className={styles.muted}
      >
        {plot.y}
      </text>
      <path className={styles.legend} d="M96 179h12" />
      <text x="112" y="182" fontSize="9.5">
        {plot.legend}
      </text>
      <Table />
      <Matrix />
    </>
  );
}

function Summary({ layout }) {
  return (
    <>
      <text x="12" y="18" fontSize="11" className={styles.bold}>
        {runs[0].name}
      </text>
      <Actions layout={layout} y={13} />
      <path className={styles.line} d={`M0 26H${layout.panel.width}`} />
      <Plot x={30} y={34} size={88} />
      <g data-part="figure" transform="translate(142 50)">
        <text fontSize="10.5" className={styles.muted}>
          {summary.title}
        </text>
        <text y="30" fontSize="22" className={styles.semibold}>
          {summary.score}
        </text>
        {summary.lines.map((text, index) => (
          <text key={text} y={52 + index * 16} fontSize="10.5" className={styles.muted}>
            {text}
          </text>
        ))}
      </g>
    </>
  );
}

export default function Results({ layout }) {
  const { x, y, width, height } = layout.panel;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-part="results">
        <rect className={styles.shadow} x="1" y="3" width={width} height={height} rx="6" />
        <rect className={styles.surface} width={width} height={height} rx="6" />
        {layout.across ? <Detailed layout={layout} /> : <Summary layout={layout} />}
        <FoldedRuns layout={layout} />
      </g>
    </g>
  );
}
