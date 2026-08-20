"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./test.module.css";

type CareerId =
  | "ingenieria"
  | "medicina"
  | "matematicas"
  | "derecho"
  | "administracion"
  | "psicologia"
  | "arquitectura"
  | "contaduria"
  | "enfermeria"
  | "comunicacion";

type ScoreMap = Record<CareerId, number>;

type Career = {
  id: CareerId;
  name: string;
  concept: string;
  dailyUse: string;
  difficulties: string;
  specialties: string[];
};

type Answer = {
  id: string;
  text: string;
  scores: ScoreMap;
};

type Question = {
  id: number;
  scene: string;
  image: string;
  title: string;
  description: string;
  systemLabel: string;
  answers: Answer[];
};

const careerIds: CareerId[] = [
  "ingenieria",
  "medicina",
  "matematicas",
  "derecho",
  "administracion",
  "psicologia",
  "arquitectura",
  "contaduria",
  "enfermeria",
  "comunicacion",
];

const emptyScores = (): ScoreMap => ({
  ingenieria: 0,
  medicina: 0,
  matematicas: 0,
  derecho: 0,
  administracion: 0,
  psicologia: 0,
  arquitectura: 0,
  contaduria: 0,
  enfermeria: 0,
  comunicacion: 0,
});

const careers: Career[] = [
  {
    id: "ingenieria",
    name: "Ingeniería",
    concept:
      "Disciplina que aplica principios científicos y matemáticos para diseñar, construir y optimizar estructuras, máquinas, sistemas y procesos.",
    dailyUse:
      "Permite que funcionen las redes de internet, los teléfonos inteligentes, la distribución de agua potable, el transporte público y los edificios seguros.",
    difficulties:
      "Alta exigencia matemática, necesidad de actualización constante ante nuevas tecnologías y responsabilidad por la seguridad de las personas en cada diseño.",
    specialties: [
      "Ingeniería de Sistemas / Software",
      "Ingeniería Civil",
      "Ingeniería Industrial",
    ],
  },
  {
    id: "medicina",
    name: "Medicina",
    concept:
      "Ciencia dedicada al estudio de la salud, la prevención, el diagnóstico y el tratamiento de enfermedades humanas.",
    dailyUse:
      "Preserva la vida, alivia el dolor físico, diagnostica padecimientos a tiempo y previene epidemias en la sociedad.",
    difficulties:
      "Carga laboral agotadora, alto nivel de estrés emocional al lidiar con el sufrimiento humano y una formación académica extensa e ininterrumpida.",
    specialties: ["Cirugía General", "Pediatría", "Psiquiatría"],
  },
  {
    id: "matematicas",
    name: "Matemáticas",
    concept:
      "Ciencia formal que estudia las propiedades, relaciones y estructuras de entidades abstractas como números, figuras geométricas y símbolos.",
    dailyUse:
      "Fundamenta la seguridad de las transacciones bancarias, la predicción del clima, la optimización de rutas y la gestión financiera.",
    difficulties:
      "Alto grado de abstracción, falta de comprensión social sobre sus aplicaciones prácticas y exigencia de un razonamiento lógico impecable.",
    specialties: [
      "Matemática Pura",
      "Matemática Aplicada",
      "Ciencia de Datos / Estadística",
    ],
  },
  {
    id: "derecho",
    name: "Derecho",
    concept:
      "Conjunto de principios y normas que regulan la conducta humana en sociedad y la resolución justa de conflictos.",
    dailyUse:
      "Garantiza el cumplimiento de contratos, protege derechos fundamentales y mantiene el orden social.",
    difficulties:
      "Alta burocracia en los sistemas judiciales, dilemas éticos complejos y necesidad de analizar constantes reformas legislativas.",
    specialties: [
      "Derecho Penal",
      "Derecho Corporativo / Comercial",
      "Derecho Constitucional y DDHH",
    ],
  },
  {
    id: "administracion",
    name: "Administración de Empresas",
    concept:
      "Ciencia social y técnica enfocada en la planificación, organización, dirección y control de los recursos de una organización.",
    dailyUse:
      "Asegura que productos y servicios estén disponibles, optimiza presupuestos y permite organizar personas y recursos.",
    difficulties:
      "Alta presión por resultados económicos, toma de decisiones en incertidumbre y gestión de conflictos interpersonales.",
    specialties: [
      "Finanzas y Contabilidad Estratégica",
      "Marketing y Negocios Digitales",
      "Gestión del Talento Humano",
    ],
  },
  {
    id: "psicologia",
    name: "Psicología",
    concept:
      "Ciencia que analiza la conducta, los procesos mentales y las emociones de los individuos en diversos entornos.",
    dailyUse:
      "Ayuda a gestionar el estrés, mejorar la comunicación y brindar apoyo frente a dificultades emocionales y cognitivas.",
    difficulties:
      "Riesgo de desgaste empático, estigma social y complejidad impredecible de la mente humana.",
    specialties: [
      "Psicología Clínica",
      "Psicología Organizacional",
      "Psicología Educativa",
    ],
  },
  {
    id: "arquitectura",
    name: "Arquitectura",
    concept:
      "Arte y técnica de proyectar, diseñar y construir edificios y espacios urbanos modificando el hábitat humano.",
    dailyUse:
      "Crea viviendas, escuelas, parques, espacios comerciales y ciudades funcionales.",
    difficulties:
      "Ajustar la visión creativa a presupuestos limitados, cumplir normativas y gestionar imprevistos de obra.",
    specialties: [
      "Diseño Urbano y Urbanismo",
      "Diseño de Interiores",
      "Paisajismo y Arquitectura Sostenible",
    ],
  },
  {
    id: "contaduria",
    name: "Contaduría Pública",
    concept:
      "Disciplina que mide, registra y analiza el patrimonio y las operaciones financieras de personas y empresas.",
    dailyUse:
      "Mantiene las finanzas claras, asegura el pago correcto de impuestos y ayuda a evitar multas o quiebras.",
    difficulties:
      "Carga de trabajo intensa durante temporadas tributarias, rigurosidad numérica y cambios normativos frecuentes.",
    specialties: [
      "Auditoría y Control de Gestión",
      "Derecho Tributario / Fiscal",
      "Contabilidad Financiera y de Costos",
    ],
  },
  {
    id: "enfermeria",
    name: "Enfermería",
    concept:
      "Ciencia del cuidado de la salud enfocada en la atención integral y autónoma de personas enfermas o sanas.",
    dailyUse:
      "Proporciona curaciones, administración segura de medicamentos, asistencia en emergencias y educación sobre autocuidado.",
    difficulties:
      "Alto desgaste físico, retribución económica a menudo desproporcionada con respecto al esfuerzo y exposición a riesgos biológicos.",
    specialties: [
      "Enfermería Intensiva (UCI)",
      "Enfermería Quirúrgica",
      "Enfermería Comunitaria y Salud Pública",
    ],
  },
  {
    id: "comunicacion",
    name: "Comunicación Social",
    concept:
      "Estudio de los procesos de intercambio de información, mensajes y significados a través de diversos canales y medios.",
    dailyUse:
      "Mantiene informada a la ciudadanía, visibiliza problemáticas y facilita la producción de contenidos.",
    difficulties:
      "Saturación de información, fake news, inestabilidad laboral y adaptación constante a plataformas digitales.",
    specialties: [
      "Periodismo Digital e Investigativo",
      "Comunicación Organizacional",
      "Producción Audiovisual y Multimedial",
    ],
  },
];

const makeScores = (values: Partial<ScoreMap>): ScoreMap => ({
  ...emptyScores(),
  ...values,
});

const questions: Question[] = [
  {
    id: 1,
    scene: "FALLA DE ENERGÍA",
    image: "/test/escenario-01.jpg",
    title: "La planta acaba de perder estabilidad.",
    description:
      "Los sistemas comienzan a fallar. Tienes segundos para decidir qué hacer primero.",
    systemLabel: "POWER GRID / FAILURE 001",
    answers: [
      {
        id: "a",
        text: "Buscar el patrón exacto de la falla.",
        scores: makeScores({
          ingenieria: 5,
          matematicas: 4,
          contaduria: 1,
        }),
      },
      {
        id: "b",
        text: "Organizar al equipo y repartir responsabilidades.",
        scores: makeScores({
          administracion: 5,
          comunicacion: 3,
          derecho: 1,
        }),
      },
      {
        id: "c",
        text: "Verificar primero si alguien está en peligro.",
        scores: makeScores({
          medicina: 4,
          enfermeria: 5,
          psicologia: 2,
        }),
      },
      {
        id: "d",
        text: "Investigar qué originó el problema.",
        scores: makeScores({
          matematicas: 5,
          ingenieria: 4,
          derecho: 2,
          psicologia: 1,
        }),
      },
    ],
  },
  {
    id: 2,
    scene: "INTERFAZ ACTIVA",
    image: "/test/escenario-02.jpg",
    title: "El sistema abre una interfaz desconocida.",
    description:
      "Aparecen datos, alertas y múltiples rutas posibles. Nadie sabe qué significa cada indicador.",
    systemLabel: "CORE INTERFACE / ACCESS GRANTED",
    answers: [
      {
        id: "a",
        text: "Ordenar los datos y encontrar una relación.",
        scores: makeScores({
          matematicas: 5,
          ingenieria: 4,
          contaduria: 2,
        }),
      },
      {
        id: "b",
        text: "Explicar al resto qué está ocurriendo.",
        scores: makeScores({
          comunicacion: 5,
          psicologia: 3,
          administracion: 2,
        }),
      },
      {
        id: "c",
        text: "Buscar riesgos y reglas antes de actuar.",
        scores: makeScores({
          derecho: 5,
          contaduria: 3,
          ingenieria: 2,
        }),
      },
      {
        id: "d",
        text: "Diseñar una forma más clara de interactuar con la interfaz.",
        scores: makeScores({
          arquitectura: 5,
          comunicacion: 4,
          ingenieria: 2,
        }),
      },
    ],
  },
  {
    id: 3,
    scene: "MAPA DE OPERACIONES",
    image: "/test/escenario-03.jpg",
    title: "La ciudad aparece en el mapa.",
    description:
      "Debes elegir cómo avanzar mientras el sistema muestra diferentes rutas y recursos.",
    systemLabel: "CITY MAP / ROUTE ANALYSIS",
    answers: [
      {
        id: "a",
        text: "Elegir la ruta más eficiente con los datos disponibles.",
        scores: makeScores({
          matematicas: 5,
          ingenieria: 4,
          administracion: 2,
        }),
      },
      {
        id: "b",
        text: "Evaluar qué ruta reduce riesgos para las personas.",
        scores: makeScores({
          medicina: 3,
          enfermeria: 4,
          derecho: 3,
          psicologia: 2,
        }),
      },
      {
        id: "c",
        text: "Pensar cómo debería organizarse mejor la ciudad.",
        scores: makeScores({
          arquitectura: 5,
          administracion: 4,
          ingenieria: 3,
        }),
      },
      {
        id: "d",
        text: "Investigar quién controla cada zona y bajo qué normas.",
        scores: makeScores({
          derecho: 5,
          comunicacion: 2,
          administracion: 2,
        }),
      },
    ],
  },
  {
    id: 4,
    scene: "MEGACIUDAD",
    image: "/test/escenario-04.jpg",
    title: "La ciudad está funcionando al límite.",
    description:
      "Las decisiones del sistema afectan a miles de personas. El problema deja de ser puramente técnico.",
    systemLabel: "METROPOLIS / HUMAN FACTOR",
    answers: [
      {
        id: "a",
        text: "Optimizar el sistema completo.",
        scores: makeScores({
          ingenieria: 5,
          administracion: 4,
          matematicas: 3,
        }),
      },
      {
        id: "b",
        text: "Entender cómo reaccionan las personas.",
        scores: makeScores({
          psicologia: 5,
          medicina: 2,
          enfermeria: 3,
          comunicacion: 3,
        }),
      },
      {
        id: "c",
        text: "Definir qué debería ser legal y justo.",
        scores: makeScores({
          derecho: 5,
          administracion: 2,
          comunicacion: 2,
        }),
      },
      {
        id: "d",
        text: "Pensar cómo transformar el espacio urbano.",
        scores: makeScores({
          arquitectura: 5,
          ingenieria: 3,
          comunicacion: 2,
        }),
      },
    ],
  },
  {
    id: 5,
    scene: "DECISIÓN FINAL",
    image: "/test/escenario-05.jpg",
    title: "El sistema te entrega el control.",
    description:
      "Tienes una última decisión. No existe una respuesta perfecta.",
    systemLabel: "FINAL DECISION / PROFILE COMPLETE",
    answers: [
      {
        id: "a",
        text: "Resolver el problema desde la lógica.",
        scores: makeScores({
          ingenieria: 5,
          matematicas: 5,
          contaduria: 2,
        }),
      },
      {
        id: "b",
        text: "Resolverlo poniendo a las personas primero.",
        scores: makeScores({
          medicina: 5,
          enfermeria: 5,
          psicologia: 4,
        }),
      },
      {
        id: "c",
        text: "Tomar la decisión que genere mejores resultados.",
        scores: makeScores({
          administracion: 5,
          contaduria: 4,
          derecho: 2,
        }),
      },
      {
        id: "d",
        text: "Transformar la forma en que la ciudad entiende el problema.",
        scores: makeScores({
          comunicacion: 5,
          arquitectura: 4,
          psicologia: 3,
        }),
      },
    ],
  },
];

function playTone(
  type: "click" | "select" | "transition" | "success" | "error",
) {
  if (typeof window === "undefined") return;

  const AudioContextClass =
    window.AudioContext ||
    (
      window as typeof window & {
        webkitAudioContext?: typeof AudioContext;
      }
    ).webkitAudioContext;

  if (!AudioContextClass) return;

  const context = new AudioContextClass();

  if (context.state === "suspended") {
    void context.resume();
  }

  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.connect(gain);
  gain.connect(context.destination);

  const now = context.currentTime;

  const frequencies: Record<typeof type, number> = {
    click: 150,
    select: 260,
    transition: 90,
    success: 520,
    error: 110,
  };

  oscillator.frequency.setValueAtTime(frequencies[type], now);

  if (type === "transition") {
    oscillator.frequency.exponentialRampToValueAtTime(240, now + 0.16);
  }

  if (type === "success") {
    oscillator.frequency.exponentialRampToValueAtTime(900, now + 0.18);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.07, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

  oscillator.start(now);
  oscillator.stop(now + 0.22);

  window.setTimeout(() => {
    void context.close();
  }, 300);
}

export default function TestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [scores, setScores] = useState<ScoreMap>(emptyScores);
  const [finished, setFinished] = useState(false);
  const [showCareerDetails, setShowCareerDetails] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [started, setStarted] = useState(false);

  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const question = questions[currentQuestion];

  const winner = useMemo(() => {
    return [...careers].sort(
      (a, b) =>
        scores[b.id] - scores[a.id] ||
        careerIds.indexOf(a.id) - careerIds.indexOf(b.id),
    )[0];
  }, [scores]);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  useEffect(() => {
    return () => {
      if (transitionTimer.current) {
        clearTimeout(transitionTimer.current);
      }
    };
  }, []);

  const handleStart = () => {
    setStarted(true);
    playTone("click");
  };

  const handleAnswer = (answer: Answer) => {
    if (transitioning) return;

    playTone("select");
    setSelectedAnswer(answer.id);

    setScores((previous) => {
      const next = { ...previous };

      careerIds.forEach((careerId) => {
        next[careerId] =
          previous[careerId] + (answer.scores[careerId] ?? 0);
      });

      return next;
    });
  };

  const handleNext = () => {
    if (!selectedAnswer || transitioning) {
      playTone("error");
      return;
    }

    setTransitioning(true);
    playTone("transition");

    transitionTimer.current = setTimeout(() => {
      if (currentQuestion === questions.length - 1) {
        setFinished(true);
        setTransitioning(false);
        playTone("success");
        return;
      }

      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
      setTransitioning(false);
    }, 420);
  };

  const restart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScores(emptyScores());
    setFinished(false);
    setShowCareerDetails(false);
    setTransitioning(false);
    setStarted(false);
    playTone("click");
  };

  if (!started) {
    return (
      <main className={styles.page}>
        <div className={styles.cyberNoise} />
        <div className={styles.scanlines} />

        <header className={styles.navbar}>
          <div className={styles.logo}>
            <span>V</span>APD
          </div>

          <div className={styles.navText}>ORIENTACIÓN ACADÉMICA</div>
        </header>

        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              VAPD / INTERACTIVE CAREER SYSTEM
            </span>

            <h1>
              Descubre qué
              <br />
              <span>puede encajar contigo.</span>
            </h1>

            <p className={styles.heroText}>
              Una experiencia interactiva de cinco decisiones. No buscamos una
              respuesta correcta. Buscamos patrones en la forma en que decides.
            </p>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={handleStart}
            >
              INICIAR EXPERIENCIA
              <span>→</span>
            </button>
          </div>

          <div className={styles.heroAside}>
            <div className={styles.stat}>
              <strong>05</strong>
              <span>decisiones</span>
            </div>

            <div className={styles.stat}>
              <strong>10</strong>
              <span>carreras</span>
            </div>

            <div className={styles.stat}>
              <strong>01</strong>
              <span>resultado</span>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (showCareerDetails) {
    return (
      <main className={styles.page}>
        <div className={styles.cyberNoise} />
        <div className={styles.scanlines} />

        <header className={styles.navbar}>
          <div className={styles.logo}>
            <span>V</span>APD
          </div>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={restart}
          >
            REINICIAR
          </button>
        </header>

        <section className={styles.careerDetail}>
          <div className={styles.resultHeader}>
            <span className={styles.eyebrow}>
              CAREER DATABASE / PROFILE
            </span>

            <div className={styles.resultNumber}>10 / 10</div>

            <h1>{winner.name}</h1>

            <p>
              Este perfil fue seleccionado a partir de tus decisiones durante
              las cinco situaciones.
            </p>
          </div>

          <div className={styles.careerGrid}>
            <article className={styles.infoCard}>
              <span>CONCEPTO</span>
              <h2>¿Qué es?</h2>
              <p>{winner.concept}</p>
            </article>

            <article className={styles.infoCard}>
              <span>VIDA REAL</span>
              <h2>¿Para qué sirve?</h2>
              <p>{winner.dailyUse}</p>
            </article>

            <article className={styles.infoCard}>
              <span>REALIDAD</span>
              <h2>¿Qué dificultades tiene?</h2>
              <p>{winner.difficulties}</p>
            </article>

            <article className={styles.infoCard}>
              <span>RUTAS</span>
              <h2>Posibles especializaciones</h2>

              <div className={styles.specialties}>
                {winner.specialties.map((specialty, index) => (
                  <div key={specialty} className={styles.specialty}>
                    <strong>
                      {String(index + 1).padStart(2, "0")}
                    </strong>
                    <span>{specialty}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <button
            type="button"
            className={styles.primaryButton}
            onClick={restart}
          >
            VOLVER A EJECUTAR TEST
            <span>↻</span>
          </button>
        </section>
      </main>
    );
  }

  if (finished) {
    return (
      <main className={styles.page}>
        <div className={styles.cyberNoise} />
        <div className={styles.scanlines} />

        <header className={styles.navbar}>
          <div className={styles.logo}>
            <span>V</span>APD
          </div>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={restart}
          >
            REINICIAR
          </button>
        </header>

        <section className={styles.resultContainer}>
          <div className={styles.resultHeader}>
            <span className={styles.eyebrow}>
              DIAGNÓSTICO COMPLETADO
            </span>

            <div className={styles.resultNumber}>05 / 05</div>

            <h1>
              La carrera que
              <br />
              <span>más encaja contigo.</span>
            </h1>

            <p>
              Tu patrón de decisiones apunta principalmente hacia el siguiente
              campo profesional.
            </p>
          </div>

          <article className={styles.resultCard}>
            <div className={styles.cardNumber}>01</div>

            <div>
              <span className={styles.eyebrow}>MATCH PRINCIPAL</span>

              <h2>{winner.name}</h2>

              <p>
                {winner.concept}
              </p>

              <div className={styles.careers}>
                {winner.specialties.map((specialty) => (
                  <span key={specialty}>{specialty}</span>
                ))}
              </div>
            </div>
          </article>

          <div className={styles.resultActions}>
            <div>
              <strong>PERFIL GENERADO</strong>
              <span>
                Basado en 5 decisiones y 10 posibles áreas académicas.
              </span>
            </div>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => {
                playTone("click");
                setShowCareerDetails(true);
              }}
            >
              DESARROLLAR CARRERA
              <span>→</span>
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main
      className={`${styles.page} ${
        transitioning ? styles.transitioning : ""
      }`}
    >
      <div className={styles.cyberNoise} />
      <div className={styles.scanlines} />

      <header className={styles.navbar}>
        <div className={styles.logo}>
          <span>V</span>APD
        </div>

        <div className={styles.navText}>
          VAPD / TEST INTERACTIVO
        </div>

        <div className={styles.questionCounter}>
          {String(currentQuestion + 1).padStart(2, "0")} /
          {String(questions.length).padStart(2, "0")}
        </div>
      </header>

      <section className={styles.testLayout}>
        <div className={styles.imagePanel}>
          <div className={styles.imageGlow} />

          <img
            src={question.image}
            alt={question.scene}
            className={styles.sceneImage}
          />

          <div className={styles.imageOverlay} />

          <div className={styles.hudTopLeft}>
            <span>VAPD_NODE</span>
            <span>ACTIVE</span>
          </div>

          <div className={styles.hudTopRight}>
            <span>SCAN</span>
            <span>100%</span>
          </div>

          <div className={styles.imageQuestion}>
            {String(question.id).padStart(2, "0")}
          </div>

          <div className={styles.hudBottom}>
            <div>
              <span>SCENE</span>
              <strong>{question.scene}</strong>
            </div>

            <div>
              <span>SYSTEM</span>
              <strong>{question.systemLabel}</strong>
            </div>
          </div>
        </div>

        <div className={styles.questionPanel}>
          <div className={styles.progressArea}>
            <div className={styles.progressText}>
              <span>PROGRESO</span>
              <strong>{Math.round(progress)}%</strong>
            </div>

            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className={styles.questionContent}>
            <span className={styles.eyebrow}>
              SITUACIÓN {String(question.id).padStart(2, "0")}
            </span>

            <h1>{question.title}</h1>

            <p>{question.description}</p>

            <div className={styles.answers}>
              {question.answers.map((answer, index) => {
                const isSelected = selectedAnswer === answer.id;

                return (
                  <button
                    type="button"
                    key={answer.id}
                    className={`${styles.answerButton} ${
                      isSelected ? styles.answerSelected : ""
                    }`}
                    onClick={() => handleAnswer(answer)}
                  >
                    <span className={styles.answerNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className={styles.answerText}>
                      {answer.text}
                    </span>

                    <span className={styles.answerArrow}>
                      {isSelected ? "✓" : "→"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.questionFooter}>
            <div className={styles.footerStatus}>
              <span>STATUS</span>
              <strong>
                {selectedAnswer ? "DECISIÓN REGISTRADA" : "ESPERANDO DECISIÓN"}
              </strong>
            </div>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={handleNext}
              disabled={!selectedAnswer || transitioning}
            >
              {currentQuestion === questions.length - 1
                ? "FINALIZAR"
                : "CONTINUAR"}
              <span>→</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}