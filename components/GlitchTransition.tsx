"use client";

import styles from "../app/test/test.module.css";

export type GlitchVariant = "collapse" | "reconfig" | "final";

interface GlitchTransitionProps {
  variant: GlitchVariant;
}

const LINES: Record<GlitchVariant, string[]> = {
  collapse: [
    "SYSTEM FAILURE",
    "POWER GRID // OFFLINE",
    "COMMUNICATION // UNSTABLE",
    "CORE RESPONSE // CRITICAL",
  ],
  reconfig: ["RECONFIGURING SYSTEM..."],
  final: [
    "CALCULANDO PERFIL...",
    "COMPILANDO DECISIONES...",
    "GENERANDO AFINIDADES...",
  ],
};

export default function GlitchTransition({ variant }: GlitchTransitionProps) {
  return (
    <div
      className={`${styles.glitchOverlay} ${styles[variant]}`}
      role="status"
      aria-live="polite"
    >
      <div className={styles.glitchNoise} aria-hidden="true" />
      <div className={styles.glitchScan} aria-hidden="true" />
      <div className={styles.glitchSlices} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className={styles.glitchText}>
        {LINES[variant].map((line) => (
          <p key={line} className={styles.glitchLine}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
