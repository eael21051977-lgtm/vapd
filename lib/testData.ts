// lib/testData.ts
// Datos estáticos del simulador. No depende de ninguna API ni backend.

export type AreaKey =
  | "administracion"
  | "sociales"
  | "comunicacion"
  | "diseno"
  | "ingenieria"
  | "matematicas"
  | "idiomas"
  | "salud"
  | "tierra";

export const CAREER_AREAS: Record<AreaKey, string> = {
  administracion: "Administración y Negocios",
  sociales: "Ciencias Sociales y Humanas",
  comunicacion: "Comunicación y Datos",
  diseno: "Diseño y Creatividad",
  ingenieria: "Ingeniería",
  matematicas: "Matemáticas",
  idiomas: "Idiomas y Cultura",
  salud: "Salud y Bienestar General",
  tierra: "Ciencias de la Tierra y Sostenibilidad",
};

export const INITIAL_SCORES: Record<AreaKey, number> = {
  administracion: 0,
  sociales: 0,
  comunicacion: 0,
  diseno: 0,
  ingenieria: 0,
  matematicas: 0,
  idiomas: 0,
  salud: 0,
  tierra: 0,
};

export interface TestOption {
  id: string;
  label: string;
  // Puntuación oculta: nunca se muestra en la interfaz.
  scores: Partial<Record<AreaKey, number>>;
}

export interface TestPhase {
  number: number; // 1..5
  code: string; // "FASE 01 // COLAPSO"
  title: string;
  intro: string; // línea de contexto/hora
  situation: string;
  image: string; // ruta esperada en /public/test/
  options: TestOption[];
}

export const TEST_PHASES: TestPhase[] = [
  {
    number: 1,
    code: "FASE 01 // COLAPSO",
    title: "EL PRIMER QUIEBRE",
    intro: "03:17 A.M.",
    situation:
      "La red energética de la ciudad acaba de sufrir un fallo masivo. Los sistemas de comunicación son inestables y los centros de coordinación están recibiendo solicitudes simultáneas. El margen de reacción es mínimo. Tienes acceso al centro de operaciones y debes decidir qué problema atender primero.",
    image: "/test/escenario-01.jpg",
    options: [
      {
        id: "1a",
        label:
          "Organizar los suministros disponibles y establecer prioridades para los sectores más críticos.",
        scores: { administracion: 3, matematicas: 1, sociales: 1 },
      },
      {
        id: "1b",
        label:
          "Contener el conflicto entre los grupos y establecer un sistema de coordinación humana.",
        scores: { sociales: 3, salud: 1, administracion: 1 },
      },
      {
        id: "1c",
        label:
          "Recuperar los sistemas de comunicación y reconstruir la información que se está perdiendo.",
        scores: { comunicacion: 3, ingenieria: 1, matematicas: 1 },
      },
      {
        id: "1d",
        label:
          "Observar el entorno y reorganizar las rutas utilizando los elementos disponibles.",
        scores: { diseno: 3, ingenieria: 1, tierra: 1 },
      },
    ],
  },
  {
    number: 2,
    code: "FASE 02 // ENERGÍA",
    title: "LA RED FALLA",
    intro: "SECTOR 4 // SUBESTACIÓN NORTE",
    situation:
      "Los generadores de emergencia están funcionando por debajo de su capacidad. Una subestación podría volver a activarse, pero hacerlo sin evaluar el sistema podría provocar otro fallo. Debes decidir cómo intervenir.",
    image: "/test/escenario-02.jpg",
    options: [
      {
        id: "2a",
        label:
          "Intervenir directamente la maquinaria y localizar físicamente la falla del sistema.",
        scores: { ingenieria: 3, matematicas: 1, tierra: 1 },
      },
      {
        id: "2b",
        label:
          "Modelar el consumo de los sectores antes de decidir dónde debe enviarse la energía disponible.",
        scores: { matematicas: 3, administracion: 1, ingenieria: 1 },
      },
      {
        id: "2c",
        label:
          "Establecer un perímetro seguro y organizar la atención para las personas afectadas.",
        scores: { salud: 3, sociales: 1, administracion: 1 },
      },
      {
        id: "2d",
        label:
          "Evaluar el impacto del fallo sobre el agua, el terreno y los recursos disponibles.",
        scores: { tierra: 3, ingenieria: 1, salud: 1 },
      },
    ],
  },
  {
    number: 3,
    code: "FASE 03 // TRANSMISIÓN",
    title: "LA TRANSMISIÓN",
    intro: "SEÑAL EXTERNA // ORIGEN DESCONOCIDO",
    situation:
      "Los sistemas recuperan parcialmente una señal proveniente de una red externa. La transmisión contiene fragmentos de datos y protocolos que no coinciden con los utilizados localmente. Nadie sabe todavía quién está enviando la información.",
    image: "/test/escenario-03.jpg",
    options: [
      {
        id: "3a",
        label:
          "Intentar interpretar los protocolos y establecer comunicación con la red externa.",
        scores: { idiomas: 3, comunicacion: 1, sociales: 1 },
      },
      {
        id: "3b",
        label:
          "Reconstruir los datos fragmentados hasta encontrar un patrón que explique el origen del fallo.",
        scores: { comunicacion: 3, matematicas: 1, ingenieria: 1 },
      },
      {
        id: "3c",
        label:
          "Analizar matemáticamente la señal para determinar si los fragmentos siguen un patrón.",
        scores: { matematicas: 3, comunicacion: 2 },
      },
      {
        id: "3d",
        label:
          "Coordinar a los equipos y decidir qué información debe llegar primero a cada grupo.",
        scores: { administracion: 3, sociales: 1, comunicacion: 1 },
      },
    ],
  },
  {
    number: 4,
    code: "FASE 04 // DISTRIBUCIÓN",
    title: "RECURSOS LIMITADOS",
    intro: "INVENTARIO CRÍTICO // BAJO",
    situation:
      "La ciudad recupera una pequeña parte de su infraestructura, pero los recursos disponibles no alcanzan para todos los sectores. Hay que priorizar, rediseñar rutas y reducir los riesgos de las próximas horas.",
    image: "/test/escenario-04.jpg",
    options: [
      {
        id: "4a",
        label:
          "Diseñar una nueva distribución espacial de las rutas para aprovechar mejor el entorno.",
        scores: { diseno: 3, ingenieria: 1, tierra: 1 },
      },
      {
        id: "4b",
        label:
          "Calcular un modelo de racionamiento que minimice pérdidas y maximice cobertura.",
        scores: { matematicas: 3, administracion: 1 },
      },
      {
        id: "4c",
        label:
          "Identificar las zonas con mayor riesgo ambiental y priorizar las áreas más vulnerables.",
        scores: { tierra: 3, salud: 1, matematicas: 1 },
      },
      {
        id: "4d",
        label:
          "Organizar equipos de atención y protección para mantener a las personas seguras.",
        scores: { salud: 3, sociales: 2, administracion: 1 },
      },
    ],
  },
  {
    number: 5,
    code: "FASE 05 // RECONSTRUCCIÓN",
    title: "RECONSTRUCCIÓN",
    intro: "VARIAS HORAS DESPUÉS",
    situation:
      "La red comienza a estabilizarse, pero todos saben que el sistema podría volver a fallar. Esta vez no necesitas reaccionar al desastre. Debes decidir cómo evitar que vuelva a ocurrir.",
    image: "/test/escenario-05.jpg",
    options: [
      {
        id: "5a",
        label:
          "Crear un sistema de administración de recursos y coordinación para responder mejor ante futuras crisis.",
        scores: { administracion: 4, sociales: 1 },
      },
      {
        id: "5b",
        label:
          "Diseñar protocolos para reducir conflictos y fortalecer la cooperación dentro de la comunidad.",
        scores: { sociales: 4, salud: 1 },
      },
      {
        id: "5c",
        label:
          "Construir un sistema de información que permita detectar anomalías antes de que provoquen nuevos fallos.",
        scores: { comunicacion: 4, matematicas: 1, ingenieria: 1 },
      },
      {
        id: "5d",
        label:
          "Rediseñar la experiencia del sistema para hacerla más clara, visual y eficiente para las personas.",
        scores: { diseno: 4, comunicacion: 1, ingenieria: 1 },
      },
      {
        id: "5e",
        label:
          "Rediseñar físicamente la infraestructura para que sea más resistente y eficiente.",
        scores: { ingenieria: 4, diseno: 1 },
      },
      {
        id: "5f",
        label:
          "Crear modelos que permitan anticipar fallos y calcular escenarios antes de que ocurran.",
        scores: { matematicas: 4, comunicacion: 1 },
      },
      {
        id: "5g",
        label:
          "Establecer redes internacionales para intercambiar conocimiento, protocolos y cooperación.",
        scores: { idiomas: 4, sociales: 1 },
      },
      {
        id: "5h",
        label:
          "Diseñar un sistema permanente de protección y atención para las personas ante futuras emergencias.",
        scores: { salud: 4, sociales: 1, administracion: 1 },
      },
      {
        id: "5i",
        label:
          "Crear un plan de recuperación basado en agua, suelo, energía y sostenibilidad.",
        scores: { tierra: 4, salud: 1, ingenieria: 1 },
      },
    ],
  },
];
