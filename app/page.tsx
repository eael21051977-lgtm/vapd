"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [booted, setBooted] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showSub, setShowSub] = useState(false);
  const [showBtn, setShowBtn] = useState(false);
  const [showHud, setShowHud] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setBooted(true), 400);
    const t2 = setTimeout(() => setShowLogo(true), 900);
    const t3 = setTimeout(() => setShowTitle(true), 1500);
    const t4 = setTimeout(() => setShowSub(true), 2100);
    const t5 = setTimeout(() => setShowBtn(true), 2600);
    const t6 = setTimeout(() => setShowHud(true), 3000);
    return () => [t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { width: 100%; height: 100%; overflow: hidden; background: #050509; }

        .screen {
          position: relative;
          width: 100%;
          height: 100dvh;
          overflow: hidden;
          background: radial-gradient(ellipse at 30% 50%, #0d0a2e 0%, #050509 60%, #0a0010 100%);
          font-family: 'Orbitron', 'Rajdhani', Arial, sans-serif;
        }

        .screen::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 20;
          background: repeating-linear-gradient(
            to bottom,
            rgba(255,255,255,0.018) 0px,
            rgba(255,255,255,0.018) 1px,
            transparent 1px,
            transparent 4px
          );
          mix-blend-mode: overlay;
        }

        .grid-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          background-image:
            linear-gradient(rgba(0,246,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,246,255,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: grid-drift 20s linear infinite;
        }

        @keyframes grid-drift {
          from { transform: translateY(0); }
          to { transform: translateY(60px); }
        }

        .particles {
          position: absolute;
          inset: 0;
          z-index: 1;
          overflow: hidden;
        }

        .particle {
          position: absolute;
          width: 2px;
          height: 2px;
          border-radius: 50%;
          animation: float-up linear infinite;
          opacity: 0;
        }

        @keyframes float-up {
          0% { transform: translateY(100vh) translateX(0); opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.4; }
          100% { transform: translateY(-10vh) translateX(30px); opacity: 0; }
        }

        .scan-sweep {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #00F6FF, #FF00D4, transparent);
          z-index: 5;
          animation: sweep 4s ease-in-out infinite;
          opacity: 0.6;
        }

        @keyframes sweep {
          0% { top: -2px; opacity: 0; }
          5% { opacity: 0.6; }
          95% { opacity: 0.6; }
          100% { top: 100%; opacity: 0; }
        }

        .screen-glitch {
          position: absolute;
          inset: 0;
          z-index: 30;
          pointer-events: none;
          opacity: 0;
          background: linear-gradient(transparent 40%, rgba(0,246,255,0.06) 45%, transparent 50%);
          animation: screen-glitch 7s infinite steps(1);
        }

        @keyframes screen-glitch {
          0%, 91%, 100% { opacity: 0; transform: translateX(0); }
          92% { opacity: 0.6; transform: translateX(-4px); }
          93% { opacity: 0.15; transform: translateX(7px); }
          94% { opacity: 0.7; transform: translateX(-2px); }
          95% { opacity: 0; }
        }

        .cursor-glow {
          position: fixed;
          width: 200px;
          height: 200px;
          pointer-events: none;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,246,255,0.12) 0%, rgba(255,0,212,0.05) 40%, transparent 70%);
          transform: translate(-50%, -50%);
          z-index: 50;
        }

        .hud-corner {
          position: absolute;
          width: 40px;
          height: 40px;
          z-index: 10;
          opacity: 0;
          transition: opacity 0.8s ease;
        }
        .hud-corner.visible { opacity: 0.7; }
        .hud-corner.tl { top: 24px; left: 24px; border-top: 1px solid #00F6FF; border-left: 1px solid #00F6FF; }
        .hud-corner.tr { top: 24px; right: 24px; border-top: 1px solid #00F6FF; border-right: 1px solid #00F6FF; }
        .hud-corner.bl { bottom: 24px; left: 24px; border-bottom: 1px solid #00F6FF; border-left: 1px solid #00F6FF; }
        .hud-corner.br { bottom: 24px; right: 24px; border-bottom: 1px solid #00F6FF; border-right: 1px solid #00F6FF; }

        .hud-text {
          position: absolute;
          font-family: 'Rajdhani', Arial, sans-serif;
          font-size: 0.6rem;
          letter-spacing: 0.25em;
          color: rgba(0,246,255,0.45);
          text-transform: uppercase;
          z-index: 10;
          opacity: 0;
          transition: opacity 1s ease;
          animation: hud-flicker 5s infinite;
        }
        .hud-text.visible { opacity: 1; }

        @keyframes hud-flicker {
          0%, 95%, 100% { opacity: 1; }
          96% { opacity: 0.3; }
          97% { opacity: 0.8; }
          98% { opacity: 0.2; }
          99% { opacity: 1; }
        }

        .hud-line {
          position: absolute;
          height: 1px;
          background: linear-gradient(90deg, transparent, #00F6FF, transparent);
          z-index: 10;
          opacity: 0;
          transition: opacity 1s ease;
        }
        .hud-line.visible { opacity: 0.4; }

        .content {
          position: absolute;
          inset: 0;
          z-index: 15;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .logo-wrap {
          position: relative;
          width: clamp(160px, 24vw, 300px);
          height: clamp(160px, 24vw, 300px);
          margin-bottom: 2rem;
          opacity: 0;
          transform: scale(0.8);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .logo-wrap.visible {
          opacity: 1;
          transform: scale(1);
        }

        .logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          position: relative;
          z-index: 2;
          border-radius: 50%;
          filter: drop-shadow(0 0 20px rgba(255,0,212,0.6)) drop-shadow(0 0 40px rgba(0,246,255,0.4));
          animation: logo-pulse 3s ease-in-out infinite;
        }

        @keyframes logo-pulse {
          0%, 100% {
            filter: drop-shadow(0 0 20px rgba(255,0,212,0.6)) drop-shadow(0 0 40px rgba(0,246,255,0.4));
          }
          50% {
            filter: drop-shadow(0 0 35px rgba(255,0,212,0.9)) drop-shadow(0 0 60px rgba(0,246,255,0.7));
          }
        }

        .logo-ring {
          position: absolute;
          inset: -10px;
          border-radius: 50%;
          border: 1px solid rgba(0,246,255,0.4);
          animation: ring-spin 8s linear infinite;
          z-index: 1;
        }
        .logo-ring::before {
          content: "";
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          border: 1px solid rgba(255,0,212,0.25);
          animation: ring-spin 5s linear infinite reverse;
        }
        .logo-ring::after {
          content: "";
          position: absolute;
          inset: -18px;
          border-radius: 50%;
          border: 1px dashed rgba(0,246,255,0.15);
          animation: ring-spin 12s linear infinite;
        }

        @keyframes ring-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .main-title {
          position: relative;
          color: #E8FFFF;
          font-family: 'Orbitron', Arial, sans-serif;
          font-size: clamp(1.4rem, 3.5vw, 4rem);
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-align: center;
          text-shadow:
            0 0 5px #00F6FF,
            0 0 20px #00F6FF,
            0 0 45px rgba(0,246,255,0.5);
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.8s ease, transform 0.8s ease;
          margin-bottom: 0.8rem;
        }
        .main-title.visible { opacity: 1; transform: translateY(0); }

        .main-title::before {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          color: #00F6FF;
          clip-path: inset(0 0 55% 0);
          transform: translate(-3px, 0);
          animation: glitch-cyan 3s infinite steps(1);
          pointer-events: none;
        }

        .main-title::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          color: #FF00D4;
          clip-path: inset(55% 0 0 0);
          transform: translate(3px, 0);
          animation: glitch-magenta 2.5s infinite steps(1);
          pointer-events: none;
        }

        @keyframes glitch-cyan {
          0%, 88%, 100% { transform: translate(0); clip-path: inset(0 0 55% 0); }
          89% { transform: translate(-8px, 2px); clip-path: inset(10% 0 65% 0); }
          91% { transform: translate(5px, -2px); clip-path: inset(45% 0 20% 0); }
          93% { transform: translate(-3px, 1px); }
        }

        @keyframes glitch-magenta {
          0%, 84%, 100% { transform: translate(0); clip-path: inset(55% 0 0 0); }
          85% { transform: translate(7px, -2px); clip-path: inset(65% 0 10% 0); }
          88% { transform: translate(-5px, 2px); clip-path: inset(25% 0 45% 0); }
          91% { transform: translate(3px, 0); }
        }

        .subtitle {
          color: #00F6FF;
          font-family: 'Rajdhani', Arial, sans-serif;
          font-size: clamp(0.55rem, 1.1vw, 0.85rem);
          letter-spacing: 0.28em;
          text-transform: uppercase;
          text-align: center;
          text-shadow: 0 0 8px #00F6FF, 0 0 20px rgba(0,246,255,0.5);
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.6s ease, transform 0.6s ease;
          margin-bottom: 2.5rem;
        }
        .subtitle.visible { opacity: 1; transform: translateY(0); animation: terminal-flicker 6s infinite; }

        @keyframes terminal-flicker {
          0%, 96%, 100% { opacity: 1; }
          97% { opacity: 0.3; }
          98% { opacity: 0.9; }
          99% { opacity: 0.5; }
        }

        .glitch-button {
          position: relative;
          padding: 16px 52px;
          color: #E8FFFF;
          background: rgba(0, 8, 20, 0.85);
          border: 1px solid #00F6FF;
          font-family: 'Orbitron', Arial, sans-serif;
          font-size: clamp(0.65rem, 1.1vw, 0.9rem);
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow:
            0 0 10px rgba(0,246,255,0.7),
            0 0 30px rgba(0,246,255,0.2),
            inset 0 0 20px rgba(0,246,255,0.08);
          transition: all 0.15s ease;
          opacity: 0;
          transform: translateY(10px);
          clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
        }
        .glitch-button.visible {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.6s ease, transform 0.6s ease, box-shadow 0.15s ease;
        }

        .glitch-button::before {
          content: "";
          position: absolute;
          top: -1px; left: 8px; right: 8px; bottom: -1px;
          border-top: 1px solid rgba(255,0,212,0.4);
          border-bottom: 1px solid rgba(255,0,212,0.4);
          pointer-events: none;
        }

        .glitch-button:hover {
          box-shadow:
            0 0 15px #00F6FF,
            0 0 45px rgba(0,246,255,0.7),
            0 0 80px rgba(255,0,212,0.3),
            inset 0 0 20px rgba(0,246,255,0.15);
          transform: translateY(-2px);
          animation: btn-glitch 0.2s infinite;
        }

        @keyframes btn-glitch {
          0% { transform: translate(0, -2px); }
          25% { transform: translate(-2px, -3px); }
          50% { transform: translate(2px, -1px); }
          75% { transform: translate(-1px, -2px); }
          100% { transform: translate(0, -2px); }
        }

        .glitch-button:active {
          transform: scale(0.97);
          box-shadow: 0 0 25px #00F6FF, 0 0 60px #FF00D4;
          animation: none;
        }

        .credits {
          position: absolute;
          bottom: 32px;
          left: 0; right: 0;
          text-align: center;
          z-index: 15;
          opacity: 0;
          transition: opacity 1s ease;
        }
        .credits.visible { opacity: 1; }

        .credits p {
          font-family: 'Rajdhani', Arial, sans-serif;
          font-size: 0.58rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.2);
          line-height: 2.2;
        }
        .credits p.highlight { color: rgba(255,0,212,0.55); }

        .boot-overlay {
          position: fixed;
          inset: 0;
          background: #050509;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.5s ease;
        }
        .boot-overlay.hidden { opacity: 0; pointer-events: none; }

        .boot-text {
          font-family: 'Orbitron', Arial, sans-serif;
          font-size: 0.65rem;
          color: #00F6FF;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          animation: blink 0.4s infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      <div className={`boot-overlay ${booted ? "hidden" : ""}`}>
        <span className="boot-text">SYSTEM INITIALIZING...</span>
      </div>

      <div className="screen">
        <div className="grid-bg" />

        <div className="particles">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${(i * 4.16) % 100}%`,
                animationDuration: `${6 + (i % 5) * 2}s`,
                animationDelay: `${(i % 8) * 1.1}s`,
                background: i % 2 === 0 ? "#00F6FF" : "#FF00D4",
                width: i % 4 === 0 ? "3px" : "2px",
                height: i % 4 === 0 ? "3px" : "2px",
              }}
            />
          ))}
        </div>

        <div className="scan-sweep" />
        <div className="screen-glitch" />

        <div className={`hud-corner tl ${showHud ? "visible" : ""}`} />
        <div className={`hud-corner tr ${showHud ? "visible" : ""}`} />
        <div className={`hud-corner bl ${showHud ? "visible" : ""}`} />
        <div className={`hud-corner br ${showHud ? "visible" : ""}`} />

        <span className={`hud-text ${showHud ? "visible" : ""}`} style={{ top: 28, left: 68 }}>
          SYSTEM // ONLINE
        </span>
        <span className={`hud-text ${showHud ? "visible" : ""}`} style={{ top: 28, right: 68 }}>
          MONTERÍA // CÓRDOBA
        </span>
        <span className={`hud-text ${showHud ? "visible" : ""}`} style={{ top: 44, left: 68, opacity: 0.3 }}>
          NODE 01 · EDUCATIONAL NETWORK
        </span>
        <span className={`hud-text ${showHud ? "visible" : ""}`} style={{ top: 44, right: 68, opacity: 0.3 }}>
          VOCATION SIMULATOR v1.0
        </span>

        <div className={`hud-line ${showHud ? "visible" : ""}`} style={{ top: 64, left: 24, right: 24 }} />
        <div className={`hud-line ${showHud ? "visible" : ""}`} style={{ bottom: 90, left: 24, right: 24 }} />

        <div className="content">
          <div className={`logo-wrap ${showLogo ? "visible" : ""}`}>
            <div className="logo-ring" />
            <img src="/logo_vapd.jpg" alt="VAPD" className="logo-img" />
          </div>

          <h1
            className={`main-title ${showTitle ? "visible" : ""}`}
            data-text="TU VOCACIÓN, TU ELECCIÓN"
          >
            TU VOCACIÓN, TU ELECCIÓN
          </h1>

          <p className={`subtitle ${showSub ? "visible" : ""}`}>
            SIMULADOR PARA ESCOGER CARRERA · MONTERÍA, CÓRDOBA, COLOMBIA
          </p>

          <button
            className={`glitch-button ${showBtn ? "visible" : ""}`}
            onClick={() => router.push("/test")}
          >
            INICIAR SIMULACIÓN
          </button>
        </div>

        <div className={`credits ${showHud ? "visible" : ""}`}>
          <p className="highlight">COLEGIO MERCEDES ÁBREGO</p>
          <p>HECHO POR EL GRUPO EDUCATIVO CYBERPUNK</p>
          <p>Referencia educativa: Ministerio de Educación Nacional de Colombia</p>
        </div>

        <div ref={cursorRef} className="cursor-glow" />
      </div>
    </>
  );
}
