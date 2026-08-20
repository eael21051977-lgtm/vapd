"use client";

import styles from "../app/test/test.module.css";
import type { TestOption as TestOptionType } from "../../lib/testData";

interface TestOptionProps {
  option: TestOptionType;
  index: number;
  selected: boolean;
  onSelect: (option: TestOptionType) => void;
}

export default function TestOptionCard({
  option,
  index,
  selected,
  onSelect,
}: TestOptionProps) {
  const label = (index + 1).toString().padStart(2, "0");

  return (
    <button
      type="button"
      className={`${styles.optionCard} ${selected ? styles.optionSelected : ""}`}
      onClick={() => onSelect(option)}
      aria-pressed={selected}
    >
      <span className={styles.optionIndex}>{label}</span>
      <span className={styles.optionLabel}>{option.label}</span>
      <span className={styles.optionScan} aria-hidden="true" />
    </button>
  );
}
