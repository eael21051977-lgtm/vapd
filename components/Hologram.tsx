"use client";

import styles from "../app/test/test.module.css";

interface HologramProps {
  number: number;
}

export default function Hologram({ number }: HologramProps) {
  const label = number.toString().padStart(2, "0");

  return (
    <div className={styles.hologramWrap} aria-hidden="true">
      <span className={styles.hologramNumber} data-text={label}>
        {label}
      </span>
    </div>
  );
}
