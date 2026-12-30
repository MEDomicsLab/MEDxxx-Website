import { cx } from "../../../lib/cx.js";
import { plain } from "../../../lib/text.js";
import { fill } from "../../../lib/tokens.js";
import styles from "./Scene.module.css";

export default function Scene({ drawing: Drawing, title, alt, className }) {
  return (
    <figure className={cx(styles.window, className)}>
      <figcaption className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {title && <span className={styles.title}>{fill(title)}</span>}
      </figcaption>
      <div role="img" aria-label={plain(alt)} data-scene="">
        <Drawing />
      </div>
    </figure>
  );
}
