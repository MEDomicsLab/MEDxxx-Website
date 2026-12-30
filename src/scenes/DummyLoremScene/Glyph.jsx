import styles from "./DummyLoremScene.module.css";

const GLYPHS = {
  dataset: (
    <>
      <ellipse className={styles.solid} cx="10" cy="4.5" rx="7" ry="2.6" />
      <path d="M3 4.5v11c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-11M3 8.2c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6M3 11.9c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" />
    </>
  ),
  split: (
    <>
      <circle cx="10" cy="10.5" r="7.5" />
      <path className={styles.solid} d="M10 10.5V3a7.5 7.5 0 0 1 7.5 7.5Z" />
    </>
  ),
  model: <path d="M3 16 9 3l8 13ZM9 3l1 13M3 16l14-6" />,
  train: (
    <>
      <path
        strokeWidth="0.9"
        d="M5.6 4 14.4 7M5.6 4l8.8 9M5.6 10l8.8-3M5.6 10l8.8 3M5.6 16l8.8-9M5.6 16l8.8-3"
      />
      {[4, 10, 16].map((y) => (
        <circle key={y} className={styles.solid} cx="4" cy={y} r="1.6" />
      ))}
      {[7, 13].map((y) => (
        <circle key={y} className={styles.solid} cx="16" cy={y} r="1.6" />
      ))}
    </>
  ),
  analysis: (
    <>
      <path d="M3 17h14" />
      <path className={styles.solid} d="M4.5 10h3v7h-3ZM9 5h3v12H9ZM13.5 8h3v9h-3Z" />
    </>
  ),
};

export default function Glyph({ kind, x, y, scale = 1 }) {
  return (
    <g
      className={styles.glyph}
      strokeWidth="1.4"
      transform={`translate(${x} ${y}) scale(${scale})`}
    >
      {GLYPHS[kind]}
    </g>
  );
}
