"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import styles from "../app/test/test.module.css";

interface ScenarioImageProps {
  src: string;
  alt: string;
}

// ────────────────────────────────────────────────────────────────
// AQUÍ VAN LAS 5 IMÁGENES.
// Coloca los archivos en /public/test/ con estos nombres exactos:
//   /public/test/escenario-01.jpg
//   /public/test/escenario-02.jpg
//   /public/test/escenario-03.jpg
//   /public/test/escenario-04.jpg
//   /public/test/escenario-05.jpg
// Si tus archivos tienen otra extensión (.png, .webp), cambia
// únicamente el campo "image" de cada fase en lib/testData.ts.
// Mientras el archivo no exista, este componente muestra un
// marcador de posición sin romper la aplicación.
// ────────────────────────────────────────────────────────────────

export default function ScenarioImage({ src, alt }: ScenarioImageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [broken, setBroken] = useState(false);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relY * -6, y: relX * 6 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      ref={wrapRef}
      className={styles.scenarioImageWrapper}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      <span className={styles.hudCorner} data-corner="tl" aria-hidden="true" />
      <span className={styles.hudCorner} data-corner="tr" aria-hidden="true" />
      <span className={styles.hudCorner} data-corner="bl" aria-hidden="true" />
      <span className={styles.hudCorner} data-corner="br" aria-hidden="true" />

      {!broken ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 900px) 100vw, 46vw"
          className={styles.scenarioImage}
          onError={() => setBroken(true)}
          priority
        />
      ) : (
        <div className={styles.scenarioPlaceholder}>
          <span>IMAGEN NO CARGADA</span>
          <code>{src}</code>
        </div>
      )}

      <div className={styles.scenarioChroma} aria-hidden="true" />
      <div className={styles.scenarioScanlines} aria-hidden="true" />
      <div className={styles.scenarioParticles} aria-hidden="true" />
    </div>
  );
}
