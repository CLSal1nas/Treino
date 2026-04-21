const STORAGE_KEY = "2jotas-training-control-v1";
const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const MILESTONES = [3, 6, 9, 12];
const ROLE_LABELS = {
  admin: "Administrador general",
  trainer: "Entrenador",
  athlete: "Alumno",
};

function createSeededRandom(seed) {
  let value = seed;
  return function next() {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function drawCircle(ctx, x, y, radius, color, lineWidth = 0) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  if (lineWidth) {
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = color;
    ctx.stroke();
    return;
  }
  ctx.fillStyle = color;
  ctx.fill();
}

function createDisciplinePoster({ seed, palette, kind }) {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext("2d");
  const rnd = createSeededRandom(seed);
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, palette[0]);
  gradient.addColorStop(0.55, palette[1]);
  gradient.addColorStop(1, palette[2]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const glow = ctx.createRadialGradient(980, 120, 20, 980, 120, 420);
  glow.addColorStop(0, "rgba(255,255,255,0.35)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = "#ffffff";
  ctx.rotate(-0.16);
  ctx.fillRect(-40, 110, 1600, 88);
  ctx.fillRect(-120, 360, 1600, 44);
  ctx.restore();

  for (let index = 0; index < 90; index += 1) {
    const x = rnd() * canvas.width;
    const y = rnd() * canvas.height;
    const size = rnd() * 5 + 1;
    ctx.fillStyle = `rgba(255,255,255,${0.04 + rnd() * 0.08})`;
    ctx.fillRect(x, y, size, size);
  }

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (kind === "crossfit") {
    ctx.strokeStyle = "rgba(255,255,255,0.92)";
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(220, 398);
    ctx.lineTo(1040, 398);
    ctx.stroke();

    [270, 330, 930, 990].forEach((x) => drawCircle(ctx, x, 398, x < 400 ? (x === 270 ? 82 : 56) : x === 930 ? 56 : 82, "rgba(10,16,13,0.58)"));
    [270, 330, 930, 990].forEach((x) => drawCircle(ctx, x, 398, x < 400 ? (x === 270 ? 82 : 56) : x === 930 ? 56 : 82, "rgba(255,255,255,0.34)", 10));

    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(600, 210);
    ctx.lineTo(545, 308);
    ctx.lineTo(506, 390);
    ctx.moveTo(546, 308);
    ctx.lineTo(650, 338);
    ctx.lineTo(730, 420);
    ctx.moveTo(548, 308);
    ctx.lineTo(456, 252);
    ctx.moveTo(506, 390);
    ctx.lineTo(454, 560);
    ctx.moveTo(538, 408);
    ctx.lineTo(652, 566);
    ctx.stroke();
    drawCircle(ctx, 600, 168, 34, "rgba(255,255,255,0.95)");
  }

  if (kind === "running") {
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 16;
    for (let offset = 0; offset < 4; offset += 1) {
      ctx.beginPath();
      ctx.arc(190, 650, 300 + offset * 52, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(255,255,255,0.96)";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(700, 210);
    ctx.lineTo(660, 302);
    ctx.lineTo(600, 384);
    ctx.moveTo(660, 302);
    ctx.lineTo(742, 368);
    ctx.lineTo(850, 332);
    ctx.moveTo(658, 302);
    ctx.lineTo(564, 270);
    ctx.moveTo(600, 384);
    ctx.lineTo(524, 570);
    ctx.moveTo(604, 382);
    ctx.lineTo(720, 504);
    ctx.lineTo(862, 586);
    ctx.stroke();
    drawCircle(ctx, 700, 166, 30, "rgba(255,255,255,0.96)");
  }

  if (kind === "triathlon") {
    ctx.strokeStyle = "rgba(255,255,255,0.96)";
    ctx.lineWidth = 12;
    drawCircle(ctx, 460, 476, 124, "rgba(255,255,255,0.38)", 12);
    drawCircle(ctx, 828, 476, 124, "rgba(255,255,255,0.38)", 12);

    ctx.beginPath();
    ctx.moveTo(460, 476);
    ctx.lineTo(612, 360);
    ctx.lineTo(708, 476);
    ctx.lineTo(540, 476);
    ctx.lineTo(612, 360);
    ctx.lineTo(760, 332);
    ctx.lineTo(828, 476);
    ctx.moveTo(612, 360);
    ctx.lineTo(600, 286);
    ctx.lineTo(688, 286);
    ctx.moveTo(760, 332);
    ctx.lineTo(842, 292);
    ctx.stroke();

    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(668, 220);
    ctx.lineTo(608, 286);
    ctx.lineTo(564, 344);
    ctx.moveTo(608, 286);
    ctx.lineTo(700, 290);
    ctx.lineTo(790, 344);
    ctx.stroke();
    drawCircle(ctx, 668, 188, 28, "rgba(255,255,255,0.96)");

    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, 572);
    ctx.lineTo(1280, 540);
    ctx.stroke();
  }

  if (kind === "openwater") {
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 12;
    for (let wave = 0; wave < 5; wave += 1) {
      ctx.beginPath();
      for (let x = -20; x <= canvas.width + 20; x += 44) {
        const y = 360 + wave * 54 + Math.sin((x + wave * 26) / 92) * 16;
        if (x === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    drawCircle(ctx, 510, 300, 28, "rgba(255,255,255,0.95)");
    ctx.strokeStyle = "rgba(255,255,255,0.97)";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(546, 314);
    ctx.lineTo(630, 352);
    ctx.lineTo(760, 334);
    ctx.moveTo(540, 328);
    ctx.lineTo(474, 402);
    ctx.lineTo(394, 474);
    ctx.moveTo(616, 260);
    ctx.lineTo(720, 186);
    ctx.lineTo(838, 140);
    ctx.stroke();
  }

  const vignette = ctx.createLinearGradient(0, 0, 0, canvas.height);
  vignette.addColorStop(0, "rgba(8,12,10,0)");
  vignette.addColorStop(1, "rgba(8,12,10,0.38)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/png");
}

const MODULES = {
  admin: [
    { id: "overview", label: "Resumen" },
    { id: "people", label: "Personas" },
    { id: "database", label: "Base MySQL" },
    { id: "plan", label: "Planificación" },
    { id: "videos", label: "Videos" },
    { id: "tests", label: "Testeos" },
    { id: "goals", label: "Objetivos" },
    { id: "checkins", label: "Check-ins" },
  ],
  trainer: [
    { id: "overview", label: "Resumen" },
    { id: "people", label: "Alumnos" },
    { id: "database", label: "Base MySQL" },
    { id: "plan", label: "Planificación" },
    { id: "videos", label: "Videos" },
    { id: "tests", label: "Testeos" },
    { id: "goals", label: "Objetivos" },
    { id: "checkins", label: "Check-ins" },
  ],
  athlete: [
    { id: "overview", label: "Mi semana" },
    { id: "plan", label: "Rutina" },
    { id: "videos", label: "Videos" },
    { id: "tests", label: "Testeos" },
    { id: "goals", label: "Objetivos" },
    { id: "checkins", label: "Check-ins" },
  ],
};
const DISCIPLINE_META = {
  crossfit: {
    label: "CrossFit",
    tone: "coral",
    image: createDisciplinePoster({
      seed: 17,
      palette: ["#11241d", "#1a5f54", "#dc6c3d"],
      kind: "crossfit",
    }),
    summary: "Fuerza, levantamientos y metcons con bloques dobles.",
    cadence: "3 a 6 sesiones por semana",
  },
  running: {
    label: "Running",
    tone: "teal",
    image: createDisciplinePoster({
      seed: 31,
      palette: ["#0f2231", "#0f72b7", "#17a673"],
      kind: "running",
    }),
    summary: "Base aeróbica, umbral, intervalos y fondos con control de carga.",
    cadence: "4 a 7 sesiones por semana",
  },
  triathlon: {
    label: "Triatlón",
    tone: "green",
    image: createDisciplinePoster({
      seed: 49,
      palette: ["#183218", "#2f7d4b", "#d49a2d"],
      kind: "triathlon",
    }),
    summary: "Natación, bici, running y transiciones en uno o dos turnos.",
    cadence: "6 a 10 sesiones por semana",
  },
  openwater: {
    label: "Aguas abiertas",
    tone: "amber",
    image: createDisciplinePoster({
      seed: 63,
      palette: ["#10202b", "#0f5d88", "#0db0c0"],
      kind: "openwater",
    }),
    summary: "Técnica de brazada, sighting, ritmo continuo y fuerza complementaria.",
    cadence: "4 a 8 sesiones por semana",
  },
};
const MYSQL_SCHEMA = {
  engine: "MySQL 8.0",
  storage: "InnoDB",
  charset: "utf8mb4",
  scriptFile: "mysql_schema.sql",
  tables: [
    {
      name: "users",
      purpose: "Acceso unificado para administrador general, entrenadores y alumnos.",
      keys: "PK id · UNIQUE email",
      columns: [
        "id BIGINT UNSIGNED AUTO_INCREMENT",
        "role ENUM('admin','trainer','athlete')",
        "full_name VARCHAR(120)",
        "email VARCHAR(150)",
        "password_hash VARCHAR(255)",
        "city VARCHAR(120)",
        "status ENUM('active','inactive','blocked')",
      ],
      indexes: ["uk_users_email (email)", "idx_users_role_status (role, status)"],
    },
    {
      name: "disciplines",
      purpose: "Catálogo de disciplinas como CrossFit, running, triatlón y aguas abiertas.",
      keys: "PK id · UNIQUE code",
      columns: [
        "id SMALLINT UNSIGNED AUTO_INCREMENT",
        "code VARCHAR(40)",
        "name VARCHAR(80)",
        "description VARCHAR(255)",
        "is_active TINYINT(1)",
      ],
      indexes: ["uk_disciplines_code (code)"],
    },
    {
      name: "trainer_disciplines",
      purpose: "Permite que un entrenador trabaje en una o varias disciplinas.",
      keys: "PK id · FK trainer_user_id · FK discipline_id",
      columns: [
        "trainer_user_id BIGINT UNSIGNED",
        "discipline_id SMALLINT UNSIGNED",
        "created_at DATETIME",
      ],
      indexes: ["uk_trainer_discipline (trainer_user_id, discipline_id)"],
    },
    {
      name: "athlete_profiles",
      purpose: "Perfil deportivo del alumno y vínculo 1:N con su entrenador.",
      keys: "PK id · FK athlete_user_id · FK trainer_user_id",
      columns: [
        "athlete_user_id BIGINT UNSIGNED",
        "trainer_user_id BIGINT UNSIGNED",
        "primary_discipline_id SMALLINT UNSIGNED",
        "level ENUM('beginner','intermediate','advanced')",
        "focus VARCHAR(180)",
        "objective_event VARCHAR(180)",
      ],
      indexes: ["uk_athlete_user (athlete_user_id)", "idx_athlete_trainer (trainer_user_id)"],
    },
    {
      name: "objective_cycles",
      purpose: "Objetivos a 3, 6, 9 y 12 meses con avance y métrica de control.",
      keys: "PK id · FK athlete_profile_id · FK discipline_id",
      columns: [
        "milestone_months TINYINT UNSIGNED",
        "target_title VARCHAR(180)",
        "target_focus VARCHAR(255)",
        "target_metric VARCHAR(180)",
        "progress_percent DECIMAL(5,2)",
        "start_date DATE · target_date DATE",
      ],
      indexes: ["idx_objective_athlete_milestone (athlete_profile_id, milestone_months)"],
    },
    {
      name: "training_plans",
      purpose: "Contenedor de planificación semanal, mensual o por ciclo.",
      keys: "PK id · FK athlete_profile_id · FK trainer_user_id",
      columns: [
        "discipline_id SMALLINT UNSIGNED",
        "title VARCHAR(180)",
        "plan_scope ENUM('weekly','monthly','cycle')",
        "week_label VARCHAR(60)",
        "start_date DATE · end_date DATE",
        "status ENUM('draft','active','archived')",
      ],
      indexes: ["idx_plan_athlete_status (athlete_profile_id, status)"],
    },
    {
      name: "training_sessions",
      purpose: "Sesiones por día/semana, con doble turno o todos los turnos necesarios.",
      keys: "PK id · FK training_plan_id · FK athlete_profile_id",
      columns: [
        "day_of_week TINYINT UNSIGNED",
        "session_date DATE",
        "turn_label VARCHAR(40)",
        "sequence_no TINYINT UNSIGNED",
        "start_time TIME",
        "title VARCHAR(180)",
        "expected_duration_minutes SMALLINT UNSIGNED",
      ],
      indexes: ["idx_session_athlete_day (athlete_profile_id, day_of_week)", "idx_session_date (session_date)"],
    },
    {
      name: "session_exercises",
      purpose: "Detalle de ejercicios con nombre, repeticiones o tiempo y peso opcional.",
      keys: "PK id · FK training_session_id",
      columns: [
        "sort_order SMALLINT UNSIGNED",
        "exercise_name VARCHAR(180)",
        "prescription_text VARCHAR(180)",
        "repetitions VARCHAR(50)",
        "duration_seconds INT UNSIGNED",
        "distance_m INT UNSIGNED",
        "weight_kg DECIMAL(6,2)",
      ],
      indexes: ["idx_exercise_session_order (training_session_id, sort_order)"],
    },
    {
      name: "video_resources",
      purpose: "Biblioteca de apoyo técnico con videos grupales o individuales.",
      keys: "PK id · FK trainer_user_id · FK athlete_profile_id",
      columns: [
        "discipline_id SMALLINT UNSIGNED",
        "visible_scope ENUM('group','individual')",
        "resource_type ENUM('local_file','youtube','vimeo','external_mp4')",
        "title VARCHAR(180)",
        "resource_url VARCHAR(500)",
        "description TEXT",
      ],
      indexes: ["idx_video_trainer_scope (trainer_user_id, visible_scope)", "idx_video_athlete (athlete_profile_id)"],
    },
    {
      name: "test_catalog",
      purpose: "Testeos sugeridos por el sistema o creados manualmente por el entrenador.",
      keys: "PK id · FK discipline_id · FK created_by_user_id",
      columns: [
        "name VARCHAR(180)",
        "detail VARCHAR(255)",
        "cadence_label VARCHAR(80)",
        "metric_name VARCHAR(180)",
        "source_type ENUM('system','trainer')",
        "is_active TINYINT(1)",
      ],
      indexes: ["idx_test_catalog_discipline (discipline_id, source_type)"],
    },
    {
      name: "athlete_tests",
      purpose: "Agenda y resultado de testeos por alumno.",
      keys: "PK id · FK athlete_profile_id · FK trainer_user_id · FK test_catalog_id",
      columns: [
        "custom_name VARCHAR(180)",
        "detail VARCHAR(255)",
        "cadence_label VARCHAR(80)",
        "metric_target VARCHAR(180)",
        "due_date DATE",
        "result_value VARCHAR(120)",
        "status ENUM('pending','completed','cancelled')",
      ],
      indexes: ["idx_athlete_tests_due (athlete_profile_id, due_date)", "idx_athlete_tests_status (status)"],
    },
    {
      name: "session_checkins",
      purpose: "Registro de cumplimiento, RPE y observaciones cada vez que el alumno realiza algo.",
      keys: "PK id · FK athlete_profile_id · FK training_session_id",
      columns: [
        "created_by_user_id BIGINT UNSIGNED",
        "status ENUM('completed','partial','missed')",
        "effort_rpe TINYINT UNSIGNED",
        "notes TEXT",
        "checked_at DATETIME",
      ],
      indexes: ["idx_checkins_athlete_date (athlete_profile_id, checked_at)", "idx_checkins_session (training_session_id)"],
    },
  ],
  relationships: [
    "users (trainer) 1:N athlete_profiles",
    "disciplines 1:N athlete_profiles",
    "athlete_profiles 1:N objective_cycles",
    "athlete_profiles 1:N training_plans",
    "training_plans 1:N training_sessions",
    "training_sessions 1:N session_exercises",
    "athlete_profiles 1:N athlete_tests",
    "test_catalog 1:N athlete_tests",
    "athlete_profiles 1:N session_checkins",
    "training_sessions 1:N session_checkins",
  ],
  flows: [
    "Alta de entrenador y alumnos desde users + athlete_profiles.",
    "Plan semanal desde training_plans, training_sessions y session_exercises.",
    "Videos de ayuda desde video_resources con alcance grupal o individual.",
    "Objetivos por hito desde objective_cycles.",
    "Testeos sugeridos o manuales desde test_catalog y athlete_tests.",
    "Check-ins diarios con RPE y notas desde session_checkins.",
  ],
};
const TEST_SUGGESTIONS = {
  crossfit: [
    {
      name: "Front squat 5RM",
      detail: "Fuerza máxima de tren inferior.",
      cadence: "Cada 6 semanas",
      metric: "Carga máxima en 5 repeticiones",
    },
    {
      name: "Benchmark Fran",
      detail: "Potencia y tolerancia al lactato.",
      cadence: "Cada 8 semanas",
      metric: "Tiempo total",
    },
    {
      name: "Row 2000m",
      detail: "Capacidad aeróbica y control de ritmo.",
      cadence: "Mensual",
      metric: "Tiempo final y parciales",
    },
  ],
  running: [
    {
      name: "Cooper 12'",
      detail: "Estimación de consumo aeróbico.",
      cadence: "Mensual",
      metric: "Metros recorridos",
    },
    {
      name: "5K controlado",
      detail: "Ritmo de referencia para bloques de calidad.",
      cadence: "Cada 6 semanas",
      metric: "Tiempo total y pulso medio",
    },
    {
      name: "Salto CMJ",
      detail: "Fatiga neuromuscular y potencia.",
      cadence: "Semanal",
      metric: "Altura del salto",
    },
  ],
  triathlon: [
    {
      name: "CSS 400m + 200m",
      detail: "Pace de natación para series.",
      cadence: "Mensual",
      metric: "Ritmo CSS cada 100m",
    },
    {
      name: "FTP 20'",
      detail: "Zona de potencia en bici.",
      cadence: "Cada 8 semanas",
      metric: "Vatios medios",
    },
    {
      name: "5K post-bike",
      detail: "Transición bici-carrera y control de sensación.",
      cadence: "Cada 6 semanas",
      metric: "Tiempo final y RPE",
    },
  ],
  openwater: [
    {
      name: "1000m continuo",
      detail: "Ritmo sostenible y tolerancia al agua abierta.",
      cadence: "Mensual",
      metric: "Tiempo total y deriva",
    },
    {
      name: "Conteo de brazadas",
      detail: "Eficiencia técnica.",
      cadence: "Quincenal",
      metric: "Brazadas por 50m",
    },
    {
      name: "Sighting 8x100m",
      detail: "Orientación y estabilidad de ritmo.",
      cadence: "Mensual",
      metric: "Desvío de tiempo entre repeticiones",
    },
  ],
};

function buildObjectives(discipline) {
  const plans = {
    crossfit: [
      {
        months: 3,
        target: "Consolidar técnica en halterofilia y sostener 4 sesiones semanales.",
        focus: "Patrones base, core y fuerza general.",
        metric: "Asistencia > 80% y video técnico limpio.",
        progress: 36,
      },
      {
        months: 6,
        target: "Subir 10% la fuerza base en sentadilla y clean.",
        focus: "Bloques de fuerza y control de fatiga.",
        metric: "Front squat y clean +10%.",
        progress: 28,
      },
      {
        months: 9,
        target: "Mejorar benchmarks con transición más eficiente.",
        focus: "Metcons con pacing.",
        metric: "Fran y Cindy mejorados.",
        progress: 20,
      },
      {
        months: 12,
        target: "Llegar a una etapa competitiva local.",
        focus: "Pico de potencia y consistencia.",
        metric: "Clasificación o PR anual.",
        progress: 14,
      },
    ],
    running: [
      {
        months: 3,
        target: "Construir base estable de 35 a 45 km semanales.",
        focus: "Zona 2, técnica y movilidad.",
        metric: "4 semanas sin ausencias críticas.",
        progress: 42,
      },
      {
        months: 6,
        target: "Bajar el ritmo de 10K en 12 a 18 segundos por km.",
        focus: "Umbral y fuerza específica.",
        metric: "Test 5K y 10K en progreso.",
        progress: 32,
      },
      {
        months: 9,
        target: "Llegar sólido a una carrera objetivo.",
        focus: "Fondos, nutrición y descarga.",
        metric: "Larga de 18 a 24 km sin caída de ritmo.",
        progress: 21,
      },
      {
        months: 12,
        target: "Cerrar el año con mejor marca personal.",
        focus: "Periodización y puesta a punto.",
        metric: "PR validado en carrera.",
        progress: 12,
      },
    ],
    triathlon: [
      {
        months: 3,
        target: "Ordenar doble turno y tolerar carga mixta de natación, bici y trote.",
        focus: "Técnica en agua y base aeróbica.",
        metric: "6 sesiones por semana sostenidas.",
        progress: 48,
      },
      {
        months: 6,
        target: "Ganar eficiencia en transiciones y sostener bici Z3.",
        focus: "Brick sessions y control de vatios.",
        metric: "Transiciones fluidas y FTP en alza.",
        progress: 34,
      },
      {
        months: 9,
        target: "Ajustar ritmo de carrera después de la bici.",
        focus: "Bloques específicos 70.3 o sprint.",
        metric: "5K post-bike mejorado.",
        progress: 24,
      },
      {
        months: 12,
        target: "Competir con una planificación cerrada y sin baches de carga.",
        focus: "Pico de forma y taper.",
        metric: "Carrera objetivo terminada dentro del rango previsto.",
        progress: 16,
      },
    ],
    openwater: [
      {
        months: 3,
        target: "Subir tolerancia al nado continuo y mejorar sighting.",
        focus: "Técnica y confianza en agua abierta.",
        metric: "1000m continuos sin cortar ritmo.",
        progress: 39,
      },
      {
        months: 6,
        target: "Extender distancia y sostener respiración bilateral.",
        focus: "Series largas y fuerza complementaria.",
        metric: "1500m a ritmo estable.",
        progress: 29,
      },
      {
        months: 9,
        target: "Preparar una travesía o cruce específico.",
        focus: "Orientación, drafting y resistencia.",
        metric: "Entrenamientos de 3 a 5 km controlados.",
        progress: 18,
      },
      {
        months: 12,
        target: "Llegar con autonomía total a la prueba principal.",
        focus: "Pico de volumen y adaptación al entorno.",
        metric: "Evento objetivo completado.",
        progress: 11,
      },
    ],
  };
  return plans[discipline].map((item) => ({ ...item }));
}

function seedState() {
  const athletes = [
    {
      id: "ath-lucia",
      name: "Lucía Ferreyra",
      trainerId: "tr-marina",
      discipline: "triathlon",
      level: "Intermedio",
      focus: "Sprint y olímpico",
      status: "Activa",
      objectives: buildObjectives("triathlon"),
    },
    {
      id: "ath-tomas",
      name: "Tomás Vega",
      trainerId: "tr-marina",
      discipline: "running",
      level: "Avanzado",
      focus: "10K y media maratón",
      status: "Activa",
      objectives: buildObjectives("running"),
    },
    {
      id: "ath-sofia",
      name: "Sofía Torres",
      trainerId: "tr-diego",
      discipline: "crossfit",
      level: "Intermedio",
      focus: "Open y fuerza base",
      status: "Activa",
      objectives: buildObjectives("crossfit"),
    },
    {
      id: "ath-bruno",
      name: "Bruno Costa",
      trainerId: "tr-diego",
      discipline: "openwater",
      level: "Intermedio",
      focus: "Travesías y maratón acuática corta",
      status: "Activa",
      objectives: buildObjectives("openwater"),
    },
  ];

  return {
    ui: {
      role: "admin",
      module: "overview",
      selectedTrainerId: "tr-marina",
      selectedAthleteId: "ath-lucia",
      playingVideoId: null,
      goalEditorMilestone: 3,
    },
    trainers: [
      {
        id: "tr-marina",
        name: "Marina Serra",
        email: "marina@2jotas.fit",
        city: "Córdoba",
        specialty: "Triatlón y running",
        status: "Activo",
      },
      {
        id: "tr-diego",
        name: "Diego Ponce",
        email: "diego@2jotas.fit",
        city: "Rosario",
        specialty: "CrossFit y aguas abiertas",
        status: "Activo",
      },
    ],
    athletes,
    sessions: [
      {
        id: "ses-1",
        athleteId: "ath-lucia",
        trainerId: "tr-marina",
        day: "Lunes",
        turn: "Mañana",
        start: "06:30",
        title: "Natación técnica",
        discipline: "triathlon",
        note: "Respiración bilateral, alineación y salida prolija.",
        exercises: [
          { name: "Entrada en calor", prescription: "400m suaves", weight: "" },
          { name: "6x100m CSS", prescription: "15s pausa", weight: "" },
          { name: "8x50m técnica", prescription: "Sculling y codo alto", weight: "" },
        ],
      },
      {
        id: "ses-2",
        athleteId: "ath-lucia",
        trainerId: "tr-marina",
        day: "Lunes",
        turn: "Tarde",
        start: "18:30",
        title: "Fuerza general",
        discipline: "triathlon",
        note: "Bloque de gimnasio para estabilidad y transferencia.",
        exercises: [
          { name: "Sentadilla goblet", prescription: "4x8", weight: "22kg" },
          { name: "Peso muerto rumano", prescription: "4x8", weight: "50kg" },
          { name: "Plancha frontal", prescription: "3x45s", weight: "" },
        ],
      },
      {
        id: "ses-3",
        athleteId: "ath-lucia",
        trainerId: "tr-marina",
        day: "Miércoles",
        turn: "Mañana",
        start: "07:00",
        title: "Brick bici + trote",
        discipline: "triathlon",
        note: "Tocar transición sin ir a fatiga máxima.",
        exercises: [
          { name: "Rodaje bici", prescription: "50min Z2/Z3", weight: "" },
          { name: "Trote transición", prescription: "20min progresivo", weight: "" },
        ],
      },
      {
        id: "ses-4",
        athleteId: "ath-lucia",
        trainerId: "tr-marina",
        day: "Sábado",
        turn: "Mañana",
        start: "08:00",
        title: "Fondo combinado",
        discipline: "triathlon",
        note: "Carga principal de la semana.",
        exercises: [
          { name: "Bici", prescription: "80min Z2", weight: "" },
          { name: "Running", prescription: "30min suaves", weight: "" },
        ],
      },
      {
        id: "ses-5",
        athleteId: "ath-tomas",
        trainerId: "tr-marina",
        day: "Martes",
        turn: "Mañana",
        start: "07:15",
        title: "Intervalos 1K",
        discipline: "running",
        note: "Ritmo de 5K con recuperación corta.",
        exercises: [
          { name: "Calentamiento", prescription: "15min + movilidad", weight: "" },
          { name: "5x1000m", prescription: "Rec. 90s", weight: "" },
          { name: "Vuelta a la calma", prescription: "10min", weight: "" },
        ],
      },
      {
        id: "ses-6",
        athleteId: "ath-tomas",
        trainerId: "tr-marina",
        day: "Jueves",
        turn: "Tarde",
        start: "19:00",
        title: "Fuerza específica",
        discipline: "running",
        note: "Trabajo corto de fuerza y estabilidad.",
        exercises: [
          { name: "Split squat", prescription: "3x8 por pierna", weight: "18kg" },
          { name: "Peso muerto", prescription: "3x6", weight: "70kg" },
          { name: "Gemelos", prescription: "4x12", weight: "40kg" },
        ],
      },
      {
        id: "ses-7",
        athleteId: "ath-tomas",
        trainerId: "tr-marina",
        day: "Domingo",
        turn: "Mañana",
        start: "08:30",
        title: "Fondo progresivo",
        discipline: "running",
        note: "Últimos kilómetros en ritmo controlado.",
        exercises: [
          { name: "Rodaje", prescription: "18km", weight: "" },
          { name: "Nutrición", prescription: "Gel km 8 y 14", weight: "" },
        ],
      },
      {
        id: "ses-8",
        athleteId: "ath-sofia",
        trainerId: "tr-diego",
        day: "Lunes",
        turn: "Mañana",
        start: "08:00",
        title: "Fuerza olímpica",
        discipline: "crossfit",
        note: "Técnica de power clean + fuerza base.",
        exercises: [
          { name: "Power clean", prescription: "6x3", weight: "55kg" },
          { name: "Front squat", prescription: "5x5", weight: "72kg" },
          { name: "Core", prescription: "4x12", weight: "" },
        ],
      },
      {
        id: "ses-9",
        athleteId: "ath-sofia",
        trainerId: "tr-diego",
        day: "Lunes",
        turn: "Tarde",
        start: "18:00",
        title: "Metcon corto",
        discipline: "crossfit",
        note: "Pacing y limpieza en las transiciones.",
        exercises: [
          { name: "AMRAP 12", prescription: "8 thrusters + 10 box jumps + 12 pull-ups", weight: "30kg" },
        ],
      },
      {
        id: "ses-10",
        athleteId: "ath-sofia",
        trainerId: "tr-diego",
        day: "Viernes",
        turn: "Mañana",
        start: "09:00",
        title: "Gimnásticos + movilidad",
        discipline: "crossfit",
        note: "Calidad de movimiento antes de subir el volumen.",
        exercises: [
          { name: "Toes to bar", prescription: "5x8", weight: "" },
          { name: "Handstand hold", prescription: "6x30s", weight: "" },
          { name: "Movilidad hombros", prescription: "15min", weight: "" },
        ],
      },
      {
        id: "ses-11",
        athleteId: "ath-bruno",
        trainerId: "tr-diego",
        day: "Miércoles",
        turn: "Mañana",
        start: "07:00",
        title: "Nado continuo",
        discipline: "openwater",
        note: "Ritmo parejo con sighting cada 8 brazadas.",
        exercises: [
          { name: "Entrada en calor", prescription: "300m", weight: "" },
          { name: "Continuo", prescription: "1800m", weight: "" },
          { name: "Técnica", prescription: "6x50m con sighting", weight: "" },
        ],
      },
      {
        id: "ses-12",
        athleteId: "ath-bruno",
        trainerId: "tr-diego",
        day: "Viernes",
        turn: "Tarde",
        start: "18:45",
        title: "Fuerza para agua abierta",
        discipline: "openwater",
        note: "Hombro, espalda y core con foco preventivo.",
        exercises: [
          { name: "Remo sentado", prescription: "4x10", weight: "55kg" },
          { name: "Press de hombros", prescription: "3x8", weight: "18kg" },
          { name: "Plancha lateral", prescription: "3x35s", weight: "" },
        ],
      },
    ],
    videos: [],
    tests: [
      {
        id: "test-1",
        athleteId: "ath-lucia",
        trainerId: "tr-marina",
        name: "CSS 400m + 200m",
        detail: "Ajuste de ritmos de natación.",
        cadence: "Mensual",
        metric: "1:49/100m",
        dueDate: "2026-04-22",
        origin: "system",
        status: "Pendiente",
      },
      {
        id: "test-2",
        athleteId: "ath-tomas",
        trainerId: "tr-marina",
        name: "Cooper 12'",
        detail: "Seguimiento de VO2 estimado.",
        cadence: "Mensual",
        metric: "3280m",
        dueDate: "2026-04-24",
        origin: "system",
        status: "Completo",
      },
      {
        id: "test-3",
        athleteId: "ath-sofia",
        trainerId: "tr-diego",
        name: "Front squat 5RM",
        detail: "Control de fuerza máxima.",
        cadence: "Cada 6 semanas",
        metric: "82.5kg",
        dueDate: "2026-04-26",
        origin: "system",
        status: "Pendiente",
      },
    ],
    checkins: [
      {
        id: "chk-1",
        athleteId: "ath-lucia",
        sessionId: "ses-1",
        status: "Completado",
        effort: "7",
        notes: "Buena técnica, hombro estable.",
        createdAt: "2026-04-14T08:05:00",
      },
      {
        id: "chk-2",
        athleteId: "ath-lucia",
        sessionId: "ses-2",
        status: "Completado",
        effort: "8",
        notes: "Fuerza sólida. Sin dolor lumbar.",
        createdAt: "2026-04-14T20:12:00",
      },
      {
        id: "chk-3",
        athleteId: "ath-tomas",
        sessionId: "ses-5",
        status: "Completado",
        effort: "8",
        notes: "Última repetición fuerte, controlado.",
        createdAt: "2026-04-15T09:10:00",
      },
      {
        id: "chk-4",
        athleteId: "ath-sofia",
        sessionId: "ses-8",
        status: "Completado",
        effort: "9",
        notes: "Power clean técnico, aún con margen.",
        createdAt: "2026-04-14T10:16:00",
      },
      {
        id: "chk-5",
        athleteId: "ath-bruno",
        sessionId: "ses-11",
        status: "Parcial",
        effort: "6",
        notes: "Cortó 200m por frío, pero mantuvo sighting.",
        createdAt: "2026-04-16T08:02:00",
      },
    ],
  };
}

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function loadState() {
  try {
    // Intentar conectar con la API real
    const health = await fetch('/api/health').then(r => r.json());
    if (health.status === 'ok') {
      const users = await fetch('/api/users').then(r => r.json());
      const athletes = await fetch('/api/athletes').then(r => r.json());
      
      // Armar un state base provisorio desde DB
      const dbState = seedState(); // Usamos esto de base para no romper lo que aún no migramos
      
      // Acá a futuro se inyectan en dsState.trainers y dbState.athletes
      // Para esta fase inicial, comprobamos que conectó:
      console.log('Conexión con MySQL exitosa. Usuarios DB:', users);
      
      return dbState;
    }
  } catch (error) {
    console.log('API no disponible, usando mock por defecto.', error.message);
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.ui || !Array.isArray(parsed.trainers) || !Array.isArray(parsed.athletes)) {
      return seedState();
    }
    return parsed;
  } catch (error) {
    return seedState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function applyHashModule() {
  const moduleFromHash = window.location.hash.replace(/^#/, "").trim();
  if (!moduleFromHash) return;
  const allModules = Object.values(MODULES).flat().map((module) => module.id);
  if (allModules.includes(moduleFromHash)) {
    state.ui.module = moduleFromHash;
  }
}

function syncHashModule() {
  const targetHash = `#${state.ui.module}`;
  if (window.location.hash !== targetHash) {
    history.replaceState(null, "", targetHash);
  }
}

function getTrainerById(trainerId) {
  return state.trainers.find((trainer) => trainer.id === trainerId) || null;
}

function getAthleteById(athleteId) {
  return state.athletes.find((athlete) => athlete.id === athleteId) || null;
}

function getAthletesForTrainer(trainerId) {
  return state.athletes.filter((athlete) => athlete.trainerId === trainerId);
}

function getSelectedTrainer() {
  return getTrainerById(state.ui.selectedTrainerId);
}

function getSelectedAthlete() {
  return getAthleteById(state.ui.selectedAthleteId);
}

function getSessionsForAthlete(athleteId) {
  return state.sessions
    .filter((session) => session.athleteId === athleteId)
    .sort((left, right) => {
      const leftIndex = DAYS.indexOf(left.day);
      const rightIndex = DAYS.indexOf(right.day);
      if (leftIndex !== rightIndex) return leftIndex - rightIndex;
      return left.start.localeCompare(right.start);
    });
}

function getCheckinsForAthlete(athleteId) {
  return state.checkins
    .filter((checkin) => checkin.athleteId === athleteId)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

function getTestsForAthlete(athleteId) {
  return state.tests
    .filter((test) => test.athleteId === athleteId)
    .sort((left, right) => left.dueDate.localeCompare(right.dueDate));
}

function getVisibleVideos() {
  const athlete = getSelectedAthlete();
  if (!athlete) return [];
  return state.videos.filter(
    (video) =>
      video.trainerId === athlete.trainerId &&
      (video.athleteId === "all" || video.athleteId === athlete.id)
  );
}

function getAdherence(athleteId) {
  const sessions = getSessionsForAthlete(athleteId);
  if (!sessions.length) return 0;
  const completed = new Set(
    getCheckinsForAthlete(athleteId)
      .filter((checkin) => checkin.status === "Completado")
      .map((checkin) => checkin.sessionId)
  );
  return Math.round((completed.size / sessions.length) * 100);
}

function getAverageAdherence(athletes) {
  if (!athletes.length) return 0;
  const total = athletes.reduce((sum, athlete) => sum + getAdherence(athlete.id), 0);
  return Math.round(total / athletes.length);
}

function countPendingTests(athletes) {
  const athleteIds = new Set(athletes.map((athlete) => athlete.id));
  return state.tests.filter((test) => athleteIds.has(test.athleteId) && test.status !== "Completo").length;
}

function normalizeVideo(url) {
  if (/^(data:video\/|blob:)/i.test(url)) {
    return { type: "video", src: url };
  }
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(url)) {
    return { type: "video", src: url };
  }
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return id ? { type: "iframe", src: `https://www.youtube.com/embed/${id}` } : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      return id ? { type: "iframe", src: `https://www.youtube.com/embed/${id}` } : null;
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const parts = parsed.pathname.split("/").filter(Boolean);
      const id = parts.at(-1);
      return id ? { type: "iframe", src: `https://player.vimeo.com/video/${id}` } : null;
    }
  } catch (error) {
    return null;
  }
  return null;
}

function formatDate(dateValue) {
  if (!dateValue) return "Sin fecha";
  const date = new Date(`${dateValue}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? dateValue
    : date.toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "numeric" });
}

function formatDateTime(dateValue) {
  if (!dateValue) return "Sin registro";
  const date = new Date(dateValue);
  return Number.isNaN(date.getTime())
    ? dateValue
    : date.toLocaleString("es-AR", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
}

function syncUi() {
  if (!state.trainers.length) return;

  const currentRole = state.ui.role in MODULES ? state.ui.role : "admin";
  state.ui.role = currentRole;

  if (!getTrainerById(state.ui.selectedTrainerId)) {
    state.ui.selectedTrainerId = state.trainers[0].id;
  }

  const trainerAthletes = getAthletesForTrainer(state.ui.selectedTrainerId);
  let selectedAthlete = getAthleteById(state.ui.selectedAthleteId);
  if (!selectedAthlete) {
    state.ui.selectedAthleteId = trainerAthletes[0]?.id || null;
    selectedAthlete = getAthleteById(state.ui.selectedAthleteId);
  }

  if (selectedAthlete && selectedAthlete.trainerId !== state.ui.selectedTrainerId) {
    state.ui.selectedTrainerId = selectedAthlete.trainerId;
  }

  const allowedModules = MODULES[state.ui.role].map((module) => module.id);
  if (!allowedModules.includes(state.ui.module)) {
    state.ui.module = allowedModules[0];
  }

  if (!MILESTONES.includes(Number(state.ui.goalEditorMilestone))) {
    state.ui.goalEditorMilestone = 3;
  }

  const visibleVideos = getVisibleVideos();
  if (!visibleVideos.some((video) => video.id === state.ui.playingVideoId)) {
    state.ui.playingVideoId = visibleVideos[0]?.id || null;
  }
}

function updateState(mutator) {
  mutator(state);
  syncUi();
  saveState();
  render();
}

function renderControls() {
  const trainerOptions = state.trainers
    .map(
      (trainer) =>
        `<option value="${trainer.id}" ${trainer.id === state.ui.selectedTrainerId ? "selected" : ""}>${escapeHtml(
          trainer.name
        )}</option>`
    )
    .join("");

  const athleteOptions = state.athletes
    .map(
      (athlete) =>
        `<option value="${athlete.id}" ${athlete.id === state.ui.selectedAthleteId ? "selected" : ""}>${escapeHtml(
          athlete.name
        )}</option>`
    )
    .join("");

  document.getElementById("scopeControls").innerHTML = `
    <div class="control-group">
      <label for="roleSelect">Vista</label>
      <select id="roleSelect">
        ${Object.entries(ROLE_LABELS)
          .map(
            ([value, label]) =>
              `<option value="${value}" ${value === state.ui.role ? "selected" : ""}>${escapeHtml(label)}</option>`
          )
          .join("")}
      </select>
    </div>
    <div class="control-group">
      <label for="trainerSelect">Entrenador</label>
      <select id="trainerSelect">${trainerOptions}</select>
    </div>
    <div class="control-group">
      <label for="athleteSelect">Alumno</label>
      <select id="athleteSelect">${athleteOptions}</select>
    </div>
  `;
}

function metricCardsForRole() {
  const role = state.ui.role;
  const selectedTrainer = getSelectedTrainer();
  const selectedAthlete = getSelectedAthlete();
  const trainerAthletes = selectedTrainer ? getAthletesForTrainer(selectedTrainer.id) : [];
  const athleteSessions = selectedAthlete ? getSessionsForAthlete(selectedAthlete.id) : [];

  if (role === "admin") {
    return [
      {
        label: "Entrenadores activos",
        value: state.trainers.length,
        note: "Alta, seguimiento y visión global de todo el equipo.",
        tone: "tone-teal",
      },
      {
        label: "Alumnos en seguimiento",
        value: state.athletes.length,
        note: "Cada entrenador puede manejar varios alumnos en simultáneo.",
        tone: "tone-green",
      },
      {
        label: "Sesiones programadas",
        value: state.sessions.length,
        note: "Incluye doble turno y todos los bloques que hagan falta.",
        tone: "tone-amber",
      },
      {
        label: "Adherencia global",
        value: `${getAverageAdherence(state.athletes)}%`,
        note: "Check-ins consolidados sobre todas las sesiones cargadas.",
        tone: "tone-coral",
      },
    ];
  }

  if (role === "trainer") {
    return [
      {
        label: "Alumnos a cargo",
        value: trainerAthletes.length,
        note: `${escapeHtml(selectedTrainer?.specialty || "")}`,
        tone: "tone-teal",
      },
      {
        label: "Sesiones del alumno",
        value: athleteSessions.length,
        note: `Plan semanal de ${escapeHtml(selectedAthlete?.name || "")}`,
        tone: "tone-green",
      },
      {
        label: "Testeos pendientes",
        value: countPendingTests(trainerAthletes),
        note: "Sistema sugerido + carga manual del entrenador.",
        tone: "tone-amber",
      },
      {
        label: "Adherencia del grupo",
        value: `${getAverageAdherence(trainerAthletes)}%`,
        note: "Cumplimiento promedio del grupo visible.",
        tone: "tone-coral",
      },
    ];
  }

  const athleteTests = selectedAthlete ? getTestsForAthlete(selectedAthlete.id) : [];
  const completed = selectedAthlete
    ? getCheckinsForAthlete(selectedAthlete.id).filter((item) => item.status === "Completado").length
    : 0;
  return [
    {
      label: "Sesiones en la semana",
      value: athleteSessions.length,
      note: "Turnos simples o dobles según el plan cargado.",
      tone: "tone-teal",
    },
    {
      label: "Check-ins completos",
      value: completed,
      note: "Cada sesión puede registrar RPE, notas y observaciones.",
      tone: "tone-green",
    },
    {
      label: "Testeos en agenda",
      value: athleteTests.length,
      note: "Control técnico, físico y por disciplina.",
      tone: "tone-amber",
    },
    {
      label: "Cumplimiento actual",
      value: `${selectedAthlete ? getAdherence(selectedAthlete.id) : 0}%`,
      note: "Calculado sobre las sesiones ya cargadas.",
      tone: "tone-coral",
    },
  ];
}

function renderMetrics() {
  document.getElementById("metricsGrid").innerHTML = metricCardsForRole()
    .map(
      (card) => `
        <article class="metric-card ${card.tone}">
          <span class="metric-label">${escapeHtml(card.label)}</span>
          <strong>${escapeHtml(card.value)}</strong>
          <p class="metric-note">${escapeHtml(card.note)}</p>
        </article>
      `
    )
    .join("");
}

function renderDisciplines() {
  const cards = Object.entries(DISCIPLINE_META)
    .map(([key, meta]) => {
      const athletes = state.athletes.filter((athlete) => athlete.discipline === key).length;
      const sessions = state.sessions.filter((session) => session.discipline === key).length;
      return `
        <article class="discipline-card">
          <img src="${meta.image}" alt="${escapeHtml(meta.label)}">
          <div class="discipline-content">
            <h2>${escapeHtml(meta.label)}</h2>
            <p>${escapeHtml(meta.summary)}</p>
            <div class="discipline-stats">
              <span>${athletes} atletas</span>
              <span>${sessions} sesiones</span>
            </div>
            <div class="note-line">${escapeHtml(meta.cadence)}</div>
          </div>
        </article>
      `;
    })
    .join("");

  document.getElementById("disciplineGrid").innerHTML = cards;
}

function renderModules() {
  const modules = MODULES[state.ui.role];
  document.getElementById("moduleNav").innerHTML = modules
    .map(
      (module) => `
        <button class="module-pill ${module.id === state.ui.module ? "is-active" : ""}" data-action="module" data-module="${module.id}">
          ${escapeHtml(module.label)}
        </button>
      `
    )
    .join("");
}

function renderQuickAthletes(athletes) {
  return `
    <div class="entity-strip">
      ${athletes
        .map(
          (athlete) => `
            <button class="entity-chip ${athlete.id === state.ui.selectedAthleteId ? "is-active" : ""}" data-action="pick-athlete" data-athlete-id="${athlete.id}">
              ${escapeHtml(athlete.name)}
            </button>
          `
        )
        .join("")}
    </div>
  `;
}

function renderOverview() {
  const trainer = getSelectedTrainer();
  const athlete = getSelectedAthlete();
  const trainerAthletes = trainer ? getAthletesForTrainer(trainer.id) : [];
  const recentCheckins =
    state.ui.role === "admin"
      ? [...state.checkins].sort((left, right) => right.createdAt.localeCompare(left.createdAt)).slice(0, 5)
      : state.ui.role === "trainer"
      ? state.checkins
          .filter((checkin) => trainerAthletes.some((item) => item.id === checkin.athleteId))
          .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
          .slice(0, 5)
      : athlete
      ? getCheckinsForAthlete(athlete.id).slice(0, 5)
      : [];

  const overviewTableRows =
    state.ui.role === "admin"
      ? state.trainers
          .map((trainerItem) => {
            const athletesCount = getAthletesForTrainer(trainerItem.id).length;
            return `
              <tr>
                <td>${escapeHtml(trainerItem.name)}</td>
                <td>${escapeHtml(trainerItem.specialty)}</td>
                <td>${athletesCount}</td>
                <td>${escapeHtml(trainerItem.city)}</td>
                <td>${escapeHtml(trainerItem.status)}</td>
              </tr>
            `;
          })
          .join("")
      : trainerAthletes
          .map((athleteItem) => {
            const discipline = DISCIPLINE_META[athleteItem.discipline];
            return `
              <tr>
                <td>${escapeHtml(athleteItem.name)}</td>
                <td>${escapeHtml(discipline.label)}</td>
                <td>${escapeHtml(athleteItem.focus)}</td>
                <td>${getAdherence(athleteItem.id)}%</td>
                <td>${getTestsForAthlete(athleteItem.id).filter((test) => test.status !== "Completo").length}</td>
              </tr>
            `;
          })
          .join("");

  const spotlight = athlete
    ? `
      <div class="stack">
        <div class="roster-card">
          <h3>${escapeHtml(athlete.name)}</h3>
          <p class="panel-copy">${escapeHtml(athlete.focus)} · ${escapeHtml(DISCIPLINE_META[athlete.discipline].label)} · ${escapeHtml(athlete.level)}</p>
          <div class="meta-row">
            <span class="badge ${DISCIPLINE_META[athlete.discipline].tone}">${escapeHtml(DISCIPLINE_META[athlete.discipline].label)}</span>
            <span class="badge teal">${getSessionsForAthlete(athlete.id).length} sesiones</span>
            <span class="badge green">${getAdherence(athlete.id)}% cumplimiento</span>
          </div>
        </div>
        <div class="mini-grid">
          ${athlete.objectives
            .slice(0, 2)
            .map(
              (goal) => `
                <div class="mini-stat">
                  <span>${goal.months} meses</span>
                  <strong>${goal.progress}%</strong>
                  <div class="note-line">${escapeHtml(goal.target)}</div>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    `
    : `<div class="empty-state">Elegí un alumno para ver su foco de trabajo.</div>`;

  return `
    <div class="panel-grid">
      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${state.ui.role === "admin" ? "Equipo completo" : state.ui.role === "trainer" ? `Grupo de ${escapeHtml(trainer?.name || "")}` : "Semana actual"}</h2>
            <p class="panel-copy">${state.ui.role === "admin" ? "Alta de entrenadores, especialidades y estado general del plantel." : state.ui.role === "trainer" ? "Control de alumnos, pendientes y adherencia del grupo." : "Ritmo semanal, objetivo activo y seguimiento del cumplimiento."}</p>
          </div>
          ${state.ui.role !== "admin" && trainerAthletes.length ? renderQuickAthletes(trainerAthletes) : ""}
        </div>
        <div class="table-shell">
          <table class="table">
            <thead>
              <tr>
                ${
                  state.ui.role === "admin"
                    ? "<th>Entrenador</th><th>Especialidad</th><th>Alumnos</th><th>Ciudad</th><th>Estado</th>"
                    : "<th>Alumno</th><th>Disciplina</th><th>Foco</th><th>Adherencia</th><th>Tests pendientes</th>"
                }
              </tr>
            </thead>
            <tbody>${overviewTableRows || `<tr><td colspan="5">Sin datos cargados todavía.</td></tr>`}</tbody>
          </table>
        </div>
      </section>

      <section class="panel-shell">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${state.ui.role === "athlete" ? "Tu foco" : "Alumno destacado"}</h2>
            <p class="panel-copy">Objetivo actual, volumen visible y disciplina principal.</p>
          </div>
        </div>
        ${spotlight}
      </section>

      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Últimos check-ins</h2>
            <p class="panel-copy">Cumplimiento, sensación percibida y observaciones del día.</p>
          </div>
        </div>
        <div class="stack">
          ${
            recentCheckins.length
              ? recentCheckins
                  .map((checkin) => {
                    const athleteItem = getAthleteById(checkin.athleteId);
                    const session = state.sessions.find((item) => item.id === checkin.sessionId);
                    return `
                      <article class="feed-item">
                        <h3>${escapeHtml(athleteItem?.name || "Alumno")}</h3>
                        <p>${escapeHtml(session?.title || "Sesión eliminada")} · ${escapeHtml(checkin.status)} · RPE ${escapeHtml(checkin.effort)}</p>
                        <p class="note-line">${escapeHtml(checkin.notes || "Sin comentarios")} · ${escapeHtml(formatDateTime(checkin.createdAt))}</p>
                      </article>
                    `;
                  })
                  .join("")
              : '<div class="empty-state">Todavía no hay check-ins cargados.</div>'
          }
        </div>
      </section>

      <section class="panel-shell">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Próximos testeos</h2>
            <p class="panel-copy">Control rápido del trabajo que sigue.</p>
          </div>
        </div>
        <div class="stack">
          ${
            state.tests.length
              ? state.tests
                  .filter((test) => test.status !== "Completo")
                  .slice(0, 4)
                  .map((test) => {
                    const athleteItem = getAthleteById(test.athleteId);
                    return `
                      <article class="feed-item">
                        <h3>${escapeHtml(test.name)}</h3>
                        <p>${escapeHtml(athleteItem?.name || "Alumno")} · ${escapeHtml(formatDate(test.dueDate))}</p>
                        <p class="note-line">${escapeHtml(test.metric)}</p>
                      </article>
                    `;
                  })
                  .join("")
              : '<div class="empty-state">Sin testeos pendientes por ahora.</div>'
          }
        </div>
      </section>
    </div>
  `;
}

function renderPeople() {
  const trainer = getSelectedTrainer();
  const trainerAthletes = trainer ? getAthletesForTrainer(trainer.id) : [];
  const trainerCards = state.trainers
    .map((trainerItem) => {
      const athletes = getAthletesForTrainer(trainerItem.id);
      return `
        <article class="roster-card">
          <h3>${escapeHtml(trainerItem.name)}</h3>
          <p class="panel-copy">${escapeHtml(trainerItem.specialty)} · ${escapeHtml(trainerItem.city)}</p>
          <div class="meta-row">
            <span class="badge teal">${athletes.length} alumnos</span>
            <span class="badge green">${escapeHtml(trainerItem.status)}</span>
            <span class="badge amber">${escapeHtml(trainerItem.email)}</span>
          </div>
        </article>
      `;
    })
    .join("");

  const athleteCards = trainerAthletes
    .map((athlete) => {
      const discipline = DISCIPLINE_META[athlete.discipline];
      return `
        <article class="roster-card">
          <h3>${escapeHtml(athlete.name)}</h3>
          <p class="panel-copy">${escapeHtml(athlete.focus)}</p>
          <div class="meta-row">
            <span class="badge ${discipline.tone}">${escapeHtml(discipline.label)}</span>
            <span class="badge teal">${escapeHtml(athlete.level)}</span>
            <span class="badge green">${getAdherence(athlete.id)}% cumplimiento</span>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <div class="panel-grid">
      ${
        state.ui.role === "admin"
          ? `
            <section class="panel-shell">
              <div class="panel-head">
                <div>
                  <h2 class="panel-title">Alta de entrenador</h2>
                  <p class="panel-copy">Nombre, email y especialidad para habilitar el acceso.</p>
                </div>
              </div>
              <form id="trainerForm" class="stack">
                <div class="form-grid">
                  <div>
                    <label>Nombre</label>
                    <input name="name" required>
                  </div>
                  <div>
                    <label>Email</label>
                    <input name="email" type="email" required>
                  </div>
                  <div>
                    <label>Ciudad</label>
                    <input name="city" required>
                  </div>
                  <div>
                    <label>Especialidad</label>
                    <input name="specialty" placeholder="Triatlón, running, CrossFit..." required>
                  </div>
                </div>
                <div class="actions-row">
                  <button class="btn" type="submit">Dar de alta entrenador</button>
                </div>
              </form>
            </section>
          `
          : ""
      }

      <section class="panel-shell">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Alta de alumno</h2>
            <p class="panel-copy">Cada entrenador puede sumar varios alumnos y elegir la disciplina base.</p>
          </div>
        </div>
        <form id="athleteForm" class="stack">
          <div class="form-grid">
            ${
              state.ui.role === "admin"
                ? `
                  <div>
                    <label>Entrenador</label>
                    <select name="trainerId">
                      ${state.trainers
                        .map(
                          (item) =>
                            `<option value="${item.id}" ${item.id === state.ui.selectedTrainerId ? "selected" : ""}>${escapeHtml(item.name)}</option>`
                        )
                        .join("")}
                    </select>
                  </div>
                `
                : `<input type="hidden" name="trainerId" value="${escapeHtml(trainer?.id || "")}">`
            }
            <div>
              <label>Nombre</label>
              <input name="name" required>
            </div>
            <div>
              <label>Disciplina</label>
              <select name="discipline">
                ${Object.entries(DISCIPLINE_META)
                  .map(([key, meta]) => `<option value="${key}">${escapeHtml(meta.label)}</option>`)
                  .join("")}
              </select>
            </div>
            <div>
              <label>Nivel</label>
              <select name="level">
                <option>Inicial</option>
                <option selected>Intermedio</option>
                <option>Avanzado</option>
              </select>
            </div>
            <div class="full">
              <label>Foco</label>
              <input name="focus" placeholder="Meta principal o prueba objetivo" required>
            </div>
          </div>
          <div class="actions-row">
            <button class="btn" type="submit">Agregar alumno</button>
          </div>
        </form>
      </section>

      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${state.ui.role === "admin" ? "Entrenadores activos" : `Grupo de ${escapeHtml(trainer?.name || "")}`}</h2>
            <p class="panel-copy">${state.ui.role === "admin" ? "Visión completa del staff y sus especialidades." : "Elegí un alumno y seguí todo su trabajo sin salir de esta pantalla."}</p>
          </div>
          ${trainerAthletes.length ? renderQuickAthletes(trainerAthletes) : ""}
        </div>
        <div class="stack">
          ${state.ui.role === "admin" ? trainerCards : athleteCards || '<div class="empty-state">Todavía no hay alumnos cargados para este entrenador.</div>'}
        </div>
      </section>

      ${
        state.ui.role === "admin"
          ? `
            <section class="panel-shell span-2">
              <div class="panel-head">
                <div>
                  <h2 class="panel-title">Plantel completo</h2>
                  <p class="panel-copy">Todos los alumnos visibles para administración general.</p>
                </div>
              </div>
              <div class="table-shell">
                <table class="table">
                  <thead>
                    <tr>
                      <th>Alumno</th>
                      <th>Entrenador</th>
                      <th>Disciplina</th>
                      <th>Foco</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${state.athletes
                      .map((athlete) => {
                        const trainerOwner = getTrainerById(athlete.trainerId);
                        return `
                          <tr>
                            <td>${escapeHtml(athlete.name)}</td>
                            <td>${escapeHtml(trainerOwner?.name || "")}</td>
                            <td>${escapeHtml(DISCIPLINE_META[athlete.discipline].label)}</td>
                            <td>${escapeHtml(athlete.focus)}</td>
                          </tr>
                        `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
            </section>
          `
          : ""
      }
    </div>
  `;
}


function renderAthleteTrainingPlan() {
  setTimeout(() => window.initAthleteCalendar && window.initAthleteCalendar(), 50);
  return `
    <div class="panel-shell span-2" style="background:var(--bg);">
      <div id="athlete-app">
        <div class="header" style="margin-bottom: 24px;">
          <h1>Plan de entrenamiento 2026</h1>
          <p>Inicio: lunes 6 de abril &nbsp;·&nbsp; Meta: 40km natación · 120km running · 400km bici / mes</p>
        </div>
        <div class="mts" id="mts"></div>
        <div class="vols" id="vols"></div>
        <div class="leg">
          <span class="li"><span class="ld" style="background:#6ee7b7;"></span>Natación</span>
          <span class="li"><span class="ld" style="background:#93c5fd;"></span>Gimnasio</span>
          <span class="li"><span class="ld" style="background:#fca5a5;"></span>Running</span>
          <span class="li"><span class="ld" style="background:#fcd34d;"></span>Bici</span>
          <span class="li"><span class="ld" style="background:#c4b5fd;"></span>Fondo</span>
          <span class="li"><span class="ld" style="background:#fcd34d;outline:2px dashed #d97706;outline-offset:1px;"></span>Test fuerza</span>
        </div>
        <div class="sel-hint">Tocá el número del día para ver todas las sesiones · Tocá una etiqueta para ver solo esa actividad</div>
        <div class="chd"><span>LUN</span><span>MAR</span><span>MIÉ</span><span>JUE</span><span>VIE</span><span>SÁB</span><span>DOM</span></div>
        <div class="cg" id="cg"></div>
        <div class="dp" id="dp" style="display:none;"></div>
      </div>
    </div>
  `;
}

function renderPlan() {
  const athlete = getSelectedAthlete();
  const trainerAthletes = getAthletesForTrainer(state.ui.selectedTrainerId);
  const sessions = athlete ? getSessionsForAthlete(athlete.id) : [];
  const weekColumns = DAYS.map((day) => {
    const items = sessions.filter((session) => session.day === day);
    return `
      <section class="day-column">
        <h3>${escapeHtml(day)}</h3>
        ${
          items.length
            ? items
                .map(
                  (session) => `
                    <article class="session-card">
                      <div class="session-head">
                        <div>
                          <h3>${escapeHtml(session.title)}</h3>
                          <div class="session-meta">${escapeHtml(session.turn)} · ${escapeHtml(session.start)}</div>
                        </div>
                        <span class="badge ${DISCIPLINE_META[session.discipline].tone}">${escapeHtml(DISCIPLINE_META[session.discipline].label)}</span>
                      </div>
                      <p class="panel-copy">${escapeHtml(session.note || "Sin observaciones.")}</p>
                      <ul class="exercise-list">
                        ${session.exercises
                          .map(
                            (exercise) => `
                              <li>
                                <span>${escapeHtml(exercise.name)}</span>
                                <span>${escapeHtml(exercise.prescription)}${exercise.weight ? ` · ${escapeHtml(exercise.weight)}` : ""}</span>
                              </li>
                            `
                          )
                          .join("")}
                      </ul>
                      ${
                        state.ui.role !== "athlete"
                          ? `<button type="button" class="btn ghost" data-action="remove-session" data-session-id="${session.id}">Quitar sesión</button>`
                          : ""
                      }
                    </article>
                  `
                )
                .join("")
            : '<div class="empty-state">Sin carga para este día.</div>'
        }
      </section>
    `;
  }).join("");

  return `
    <div class="panel-grid">
      ${
        state.ui.role !== "athlete"
          ? `
            <section class="panel-shell">
              <div class="panel-head">
                <div>
                  <h2 class="panel-title">Nueva sesión</h2>
                  <p class="panel-copy">Cargá día, turno, ejercicios, repeticiones o tiempo y peso optativo.</p>
                </div>
              </div>
              <form id="sessionForm" class="stack">
                <div class="form-grid">
                  <div>
                    <label>Alumno</label>
                    <select name="athleteId">
                      ${trainerAthletes
                        .map(
                          (item) =>
                            `<option value="${item.id}" ${item.id === state.ui.selectedAthleteId ? "selected" : ""}>${escapeHtml(item.name)}</option>`
                        )
                        .join("")}
                    </select>
                  </div>
                  <div>
                    <label>Disciplina</label>
                    <select name="discipline">
                      ${Object.entries(DISCIPLINE_META)
                        .map(([key, meta]) => `<option value="${key}" ${key === athlete?.discipline ? "selected" : ""}>${escapeHtml(meta.label)}</option>`)
                        .join("")}
                    </select>
                  </div>
                  <div>
                    <label>Día</label>
                    <select name="day">
                      ${DAYS.map((day) => `<option value="${day}">${escapeHtml(day)}</option>`).join("")}
                    </select>
                  </div>
                  <div>
                    <label>Turno</label>
                    <input name="turn" placeholder="Mañana, tarde o doble turno" required>
                  </div>
                  <div>
                    <label>Hora</label>
                    <input name="start" type="time" required>
                  </div>
                  <div>
                    <label>Bloque</label>
                    <input name="title" placeholder="Natación técnica, metcon, fondo..." required>
                  </div>
                  <div class="full">
                    <label>Observaciones</label>
                    <textarea name="note" placeholder="Indicaciones de la sesión"></textarea>
                  </div>
                </div>
                <div>
                  <label>Ejercicios</label>
                  <div id="exerciseRows">
                    ${renderExerciseRows()}
                  </div>
                </div>
                <div class="actions-row">
                  <button class="btn secondary" type="button" id="addExerciseRow">Agregar ejercicio</button>
                  <button class="btn" type="submit">Guardar sesión</button>
                </div>
              </form>
            </section>
          `
          : ""
      }

      
      ${state.ui.role === "athlete" ? renderAthleteTrainingPlan() : `
      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${athlete ? `Semana de ${escapeHtml(athlete.name)}` : "Semana"}</h2>
            <p class="panel-copy">Plan diario por días, semanas y todos los turnos necesarios.</p>
          </div>
          ${trainerAthletes.length ? renderQuickAthletes(trainerAthletes) : ""}
        </div>
        <div class="week-grid">${weekColumns}</div>
      </section>`}
  

      <section class="panel-shell">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Carga visible</h2>
            <p class="panel-copy">Resumen rápido para ajustar el volumen de la semana.</p>
          </div>
        </div>
        ${
          athlete
            ? `
              <div class="mini-grid">
                <div class="mini-stat">
                  <span>Sesiones</span>
                  <strong>${sessions.length}</strong>
                  <div class="note-line">Bloques totales del alumno.</div>
                </div>
                <div class="mini-stat">
                  <span>Dobles turnos</span>
                  <strong>${countDoubleTurns(sessions)}</strong>
                  <div class="note-line">Días con más de una sesión.</div>
                </div>
                <div class="mini-stat">
                  <span>Disciplina base</span>
                  <strong>${escapeHtml(DISCIPLINE_META[athlete.discipline].label)}</strong>
                  <div class="note-line">${escapeHtml(athlete.focus)}</div>
                </div>
                <div class="mini-stat">
                  <span>Cumplimiento</span>
                  <strong>${getAdherence(athlete.id)}%</strong>
                  <div class="note-line">Check-ins marcados como completados.</div>
                </div>
              </div>
            `
            : '<div class="empty-state">Elegí un alumno para ver su carga semanal.</div>'
        }
      </section>
    </div>
  `;
}

function renderExerciseRows() {
  return [0, 1]
    .map(() => exerciseRowMarkup())
    .join("");
}

function exerciseRowMarkup(entry = {}) {
  return `
    <div class="exercise-row">
      <input name="exerciseName" placeholder="Nombre del ejercicio" value="${escapeHtml(entry.name || "")}">
      <input name="exercisePrescription" placeholder="Tiempo, repeticiones o series" value="${escapeHtml(entry.prescription || "")}">
      <input name="exerciseWeight" placeholder="Peso opcional" value="${escapeHtml(entry.weight || "")}">
      <button type="button" class="btn ghost" data-action="remove-exercise-row">Quitar</button>
    </div>
  `;
}

function renderDatabase() {
  const operationalTables = MYSQL_SCHEMA.tables.filter((table) =>
    ["training_plans", "training_sessions", "session_exercises", "session_checkins"].includes(table.name)
  ).length;

  return `
    <div class="panel-grid">
      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Arquitectura MySQL visible en la app</h2>
            <p class="panel-copy">Esta propuesta ya contempla que el backend está montado sobre MySQL y separa accesos, planificación, videos, testeos, objetivos y check-ins en tablas normalizadas.</p>
          </div>
        </div>
        <div class="mini-grid">
          <div class="mini-stat">
            <span>Motor</span>
            <strong>${escapeHtml(MYSQL_SCHEMA.engine)}</strong>
            <div class="note-line">Storage engine ${escapeHtml(MYSQL_SCHEMA.storage)}.</div>
          </div>
          <div class="mini-stat">
            <span>Charset</span>
            <strong>${escapeHtml(MYSQL_SCHEMA.charset)}</strong>
            <div class="note-line">Preparado para nombres, notas y descripciones largas.</div>
          </div>
          <div class="mini-stat">
            <span>Tablas</span>
            <strong>${MYSQL_SCHEMA.tables.length}</strong>
            <div class="note-line">${operationalTables} tablas operativas para el día a día.</div>
          </div>
          <div class="mini-stat">
            <span>Script base</span>
            <strong>${escapeHtml(MYSQL_SCHEMA.scriptFile)}</strong>
            <div class="note-line">DDL listo para arrancar el backend real.</div>
          </div>
        </div>
      </section>

      <section class="panel-shell">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Flujos cubiertos</h2>
            <p class="panel-copy">Cada bloque funcional de la app cae en una parte clara del esquema.</p>
          </div>
        </div>
        <ul class="db-list">
          ${MYSQL_SCHEMA.flows.map((flow) => `<li>${escapeHtml(flow)}</li>`).join("")}
        </ul>
      </section>

      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Relaciones principales</h2>
            <p class="panel-copy">La estructura evita duplicidad y deja escalable la operación con muchos entrenadores y muchos alumnos.</p>
          </div>
        </div>
        <div class="relation-grid">
          ${MYSQL_SCHEMA.relationships
            .map(
              (relation) => `
                <article class="relation-pill">${escapeHtml(relation)}</article>
              `
            )
            .join("")}
        </div>
      </section>

      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Detalle de tablas</h2>
            <p class="panel-copy">Campos base, claves y accesos recomendados para MySQL.</p>
          </div>
        </div>
        <div class="schema-grid">
          ${MYSQL_SCHEMA.tables
            .map(
              (table) => `
                <article class="schema-card">
                  <div class="schema-head">
                    <h3>${escapeHtml(table.name)}</h3>
                    <span class="badge teal">${escapeHtml(table.keys)}</span>
                  </div>
                  <p class="panel-copy">${escapeHtml(table.purpose)}</p>
                  <div class="schema-subtitle">Columnas principales</div>
                  <ul class="db-list compact">
                    ${table.columns.map((column) => `<li>${escapeHtml(column)}</li>`).join("")}
                  </ul>
                  <div class="schema-subtitle">Índices</div>
                  <ul class="db-list compact">
                    ${table.indexes.map((index) => `<li>${escapeHtml(index)}</li>`).join("")}
                  </ul>
                </article>
              `
            )
            .join("")}
        </div>
      </section>

      <section class="panel-shell">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Script SQL</h2>
            <p class="panel-copy">Podés tomar esta base y llevarla directo al backend MySQL.</p>
          </div>
        </div>
        <pre class="code-block">mysql -u TU_USUARIO -p TU_BASE &lt; mysql_schema.sql</pre>
        <div class="note-line">Archivo local incluido: ${escapeHtml(MYSQL_SCHEMA.scriptFile)}</div>
      </section>
    </div>
  `;
}

function renderVideos() {
  const athlete = getSelectedAthlete();
  const videos = getVisibleVideos();
  const activeVideo = videos.find((video) => video.id === state.ui.playingVideoId) || null;
  const activeSource = activeVideo ? normalizeVideo(activeVideo.url) : null;

  const player = activeVideo
    ? `
      <div class="player-shell">
        ${
          activeSource?.type === "iframe"
            ? `<iframe class="player-frame" src="${escapeHtml(activeSource.src)}" allowfullscreen title="${escapeHtml(activeVideo.title)}"></iframe>`
            : activeSource?.type === "video"
            ? `<video class="player-frame" src="${escapeHtml(activeSource.src)}" controls playsinline></video>`
            : `<div class="player-frame"></div>`
        }
      </div>
      <div class="player-copy">
        <h3>${escapeHtml(activeVideo.title)}</h3>
        <p class="panel-copy">${escapeHtml(activeVideo.description || "")}</p>
        <div class="meta-row">
          <span class="badge ${DISCIPLINE_META[activeVideo.discipline].tone}">${escapeHtml(DISCIPLINE_META[activeVideo.discipline].label)}</span>
          <span class="badge teal">${activeVideo.athleteId === "all" ? "Todo el grupo" : "Alumno puntual"}</span>
        </div>
      </div>
    `
    : '<div class="empty-state">Todavía no hay videos cargados para este alumno. Podés pegar un link propio y reproducirlo dentro de la app.</div>';

  return `
    <div class="panel-grid">
      ${
        state.ui.role !== "athlete"
          ? `
            <section class="panel-shell">
              <div class="panel-head">
                <div>
                  <h2 class="panel-title">Nuevo video</h2>
                  <p class="panel-copy">Acepta rutas locales MP4/WebM o links externos cuando vuelvas a tener conexión.</p>
                </div>
              </div>
              <form id="videoForm" class="stack">
                <div class="form-grid">
                  <div>
                    <label>Destino</label>
                    <select name="athleteId">
                      <option value="all">Todo el grupo</option>
                      ${getAthletesForTrainer(state.ui.selectedTrainerId)
                        .map(
                          (item) =>
                            `<option value="${item.id}" ${item.id === state.ui.selectedAthleteId ? "selected" : ""}>${escapeHtml(item.name)}</option>`
                        )
                        .join("")}
                    </select>
                  </div>
                  <div>
                    <label>Disciplina</label>
                    <select name="discipline">
                      ${Object.entries(DISCIPLINE_META)
                        .map(([key, meta]) => `<option value="${key}" ${key === athlete?.discipline ? "selected" : ""}>${escapeHtml(meta.label)}</option>`)
                        .join("")}
                    </select>
                  </div>
                  <div class="full">
                    <label>Título</label>
                    <input name="title" placeholder="Técnica, movilidad, referencia..." required>
                  </div>
                  <div class="full">
                    <label>Link</label>
                    <input name="url" placeholder="videos/tecnica.mp4 o https://..." required>
                  </div>
                  <div class="full">
                    <label>Observación</label>
                    <textarea name="description" placeholder="Qué mirar o qué corregir"></textarea>
                  </div>
                </div>
                <div class="actions-row">
                  <button class="btn" type="submit">Guardar video</button>
                </div>
              </form>
            </section>
          `
          : ""
      }

      <section class="panel-shell ${state.ui.role !== "athlete" ? "span-2" : "span-2"}">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Biblioteca del alumno</h2>
            <p class="panel-copy">Material técnico y de orientación listo para reproducir sin salir del plan.</p>
          </div>
        </div>
        <div class="video-layout">
          <div>${player}</div>
          <div class="library-list">
            ${
              videos.length
                ? videos
                    .map(
                      (video) => `
                        <article class="video-item">
                          <h3>${escapeHtml(video.title)}</h3>
                          <p class="panel-copy">${escapeHtml(video.description || "Sin observaciones.")}</p>
                          <div class="meta-row">
                            <span class="badge ${DISCIPLINE_META[video.discipline].tone}">${escapeHtml(DISCIPLINE_META[video.discipline].label)}</span>
                            <span class="badge teal">${video.athleteId === "all" ? "Grupo" : "Puntual"}</span>
                          </div>
                          <button class="btn ghost" type="button" data-action="play-video" data-video-id="${video.id}">Ver acá</button>
                        </article>
                      `
                    )
                    .join("")
                : '<div class="empty-state">La biblioteca está vacía por ahora.</div>'
            }
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderTests() {
  const athlete = getSelectedAthlete();
  const suggestions = athlete ? TEST_SUGGESTIONS[athlete.discipline] : [];
  const tests = athlete ? getTestsForAthlete(athlete.id) : [];

  return `
    <div class="panel-grid">
      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Testeos sugeridos</h2>
            <p class="panel-copy">La app propone opciones por disciplina y el entrenador puede sumar las propias.</p>
          </div>
        </div>
        <div class="test-grid">
          ${
            suggestions.length
              ? suggestions
                  .map(
                    (test) => `
                      <article class="test-card">
                        <h3>${escapeHtml(test.name)}</h3>
                        <p class="panel-copy">${escapeHtml(test.detail)}</p>
                        <div class="meta-row">
                          <span class="badge ${DISCIPLINE_META[athlete.discipline].tone}">${escapeHtml(DISCIPLINE_META[athlete.discipline].label)}</span>
                          <span class="badge teal">${escapeHtml(test.cadence)}</span>
                        </div>
                        <div class="note-line">${escapeHtml(test.metric)}</div>
                        ${
                          state.ui.role !== "athlete"
                            ? `<button class="btn ghost" type="button" data-action="adopt-test" data-name="${escapeHtml(test.name)}" data-detail="${escapeHtml(test.detail)}" data-cadence="${escapeHtml(test.cadence)}" data-metric="${escapeHtml(test.metric)}">Agregar al plan</button>`
                            : ""
                        }
                      </article>
                    `
                  )
                  .join("")
              : '<div class="empty-state">Elegí un alumno para ver sugerencias por disciplina.</div>'
          }
        </div>
      </section>

      ${
        state.ui.role !== "athlete"
          ? `
            <section class="panel-shell">
              <div class="panel-head">
                <div>
                  <h2 class="panel-title">Test propio</h2>
                  <p class="panel-copy">Cargá evaluaciones nuevas con la métrica que más te sirva.</p>
                </div>
              </div>
              <form id="testForm" class="stack">
                <div class="form-grid">
                  <div class="full">
                    <label>Nombre</label>
                    <input name="name" required>
                  </div>
                  <div class="full">
                    <label>Qué mide</label>
                    <input name="detail" required>
                  </div>
                  <div>
                    <label>Frecuencia</label>
                    <input name="cadence" placeholder="Mensual, quincenal..." required>
                  </div>
                  <div>
                    <label>Métrica</label>
                    <input name="metric" placeholder="Tiempo, vatios, peso..." required>
                  </div>
                  <div class="full">
                    <label>Fecha</label>
                    <input name="dueDate" type="date" required>
                  </div>
                </div>
                <div class="actions-row">
                  <button class="btn" type="submit">Guardar test</button>
                </div>
              </form>
            </section>
          `
          : ""
      }

      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Agenda de testeos</h2>
            <p class="panel-copy">Pendientes, completos y resultados de referencia del alumno.</p>
          </div>
        </div>
        <div class="table-shell">
          <table class="table">
            <thead>
              <tr>
                <th>Test</th>
                <th>Fecha</th>
                <th>Métrica</th>
                <th>Origen</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              ${
                tests.length
                  ? tests
                      .map(
                        (test) => `
                          <tr>
                            <td>
                              <strong>${escapeHtml(test.name)}</strong>
                              <div class="note-line">${escapeHtml(test.detail)}</div>
                            </td>
                            <td>${escapeHtml(formatDate(test.dueDate))}</td>
                            <td>${escapeHtml(test.metric)}</td>
                            <td>${escapeHtml(test.origin === "system" ? "Sistema" : "Entrenador")}</td>
                            <td>
                              <span class="badge ${test.status === "Completo" ? "green" : "amber"}">${escapeHtml(test.status)}</span>
                              ${
                                state.ui.role !== "athlete"
                                  ? `<button class="btn ghost" type="button" data-action="toggle-test" data-test-id="${test.id}">${test.status === "Completo" ? "Marcar pendiente" : "Marcar completo"}</button>`
                                  : ""
                              }
                            </td>
                          </tr>
                        `
                      )
                      .join("")
                  : '<tr><td colspan="5">Sin testeos cargados para este alumno.</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderGoals() {
  const athlete = getSelectedAthlete();
  const goal = athlete?.objectives.find((item) => item.months === Number(state.ui.goalEditorMilestone));

  return `
    <div class="panel-grid">
      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Objetivos a 3, 6, 9 y 12 meses</h2>
            <p class="panel-copy">Cada disciplina puede tener su programación específica y metas en distintos horizontes.</p>
          </div>
        </div>
        <div class="objective-grid">
          ${
            athlete
              ? athlete.objectives
                  .map(
                    (item) => `
                      <article class="timeline-card">
                        <h3>${item.months} meses</h3>
                        <p class="panel-copy">${escapeHtml(item.target)}</p>
                        <div class="note-line">${escapeHtml(item.focus)}</div>
                        <div class="note-line">${escapeHtml(item.metric)}</div>
                        <div class="progress-line">
                          <span>${item.progress}%</span>
                          <div class="progress-bar">
                            <div class="progress-fill" style="width:${item.progress}%"></div>
                          </div>
                        </div>
                        ${
                          state.ui.role !== "athlete"
                            ? `<button class="btn ghost" type="button" data-action="edit-goal" data-months="${item.months}">Editar</button>`
                            : ""
                        }
                      </article>
                    `
                  )
                  .join("")
              : '<div class="empty-state">Elegí un alumno para trabajar sus hitos.</div>'
          }
        </div>
      </section>

      <section class="panel-shell">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${state.ui.role === "athlete" ? "Meta activa" : "Actualizar objetivo"}</h2>
            <p class="panel-copy">Objetivo puntual del alumno visible.</p>
          </div>
        </div>
        ${
          athlete
            ? `
              <form id="goalForm" class="stack">
                <div class="form-grid">
                  <div class="full">
                    <label>Horizonte</label>
                    <select name="months">
                      ${MILESTONES.map(
                        (months) =>
                          `<option value="${months}" ${months === Number(state.ui.goalEditorMilestone) ? "selected" : ""}>${months} meses</option>`
                      ).join("")}
                    </select>
                  </div>
                  <div class="full">
                    <label>Meta</label>
                    <textarea name="target" ${state.ui.role === "athlete" ? "readonly" : ""}>${escapeHtml(goal?.target || "")}</textarea>
                  </div>
                  <div class="full">
                    <label>Foco</label>
                    <textarea name="focus" ${state.ui.role === "athlete" ? "readonly" : ""}>${escapeHtml(goal?.focus || "")}</textarea>
                  </div>
                  <div class="full">
                    <label>Métrica</label>
                    <input name="metric" value="${escapeHtml(goal?.metric || "")}" ${state.ui.role === "athlete" ? "readonly" : ""}>
                  </div>
                  <div class="full">
                    <label>Avance</label>
                    <input name="progress" type="number" min="0" max="100" value="${escapeHtml(goal?.progress || 0)}" ${state.ui.role === "athlete" ? "readonly" : ""}>
                  </div>
                </div>
                ${
                  state.ui.role !== "athlete"
                    ? `
                      <div class="actions-row">
                        <button class="btn" type="submit">Guardar objetivo</button>
                      </div>
                    `
                    : ""
                }
              </form>
            `
            : '<div class="empty-state">No hay un alumno activo para editar.</div>'
        }
      </section>

      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Programación por disciplina</h2>
            <p class="panel-copy">Cada línea de trabajo arranca con un marco distinto según la especialidad del alumno.</p>
          </div>
        </div>
        <div class="stack">
          ${Object.entries(DISCIPLINE_META)
            .map(([key, meta]) => {
              const sampleGoal = buildObjectives(key)[0];
              return `
                <article class="roster-card">
                  <h3>${escapeHtml(meta.label)}</h3>
                  <p class="panel-copy">${escapeHtml(meta.summary)}</p>
                  <div class="meta-row">
                    <span class="badge ${meta.tone}">${escapeHtml(meta.cadence)}</span>
                    <span class="badge teal">${escapeHtml(sampleGoal.target)}</span>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function renderCheckins() {
  const athlete = getSelectedAthlete();
  const trainerAthletes = getAthletesForTrainer(state.ui.selectedTrainerId);
  const sessions = athlete ? getSessionsForAthlete(athlete.id) : [];
  const checkins =
    state.ui.role === "athlete"
      ? athlete
        ? getCheckinsForAthlete(athlete.id)
        : []
      : state.checkins
          .filter((checkin) => trainerAthletes.some((item) => item.id === checkin.athleteId))
          .sort((left, right) => right.createdAt.localeCompare(left.createdAt));

  return `
    <div class="panel-grid">
      <section class="panel-shell">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Registrar check-in</h2>
            <p class="panel-copy">Marcá si se hizo, cómo se sintió y cualquier observación útil.</p>
          </div>
        </div>
        ${
          athlete && sessions.length
            ? `
              <form id="checkinForm" class="stack">
                <div class="form-grid">
                  ${
                    state.ui.role !== "athlete"
                      ? `
                        <div class="full">
                          <label>Alumno</label>
                          <select name="athleteId">
                            ${trainerAthletes
                              .map(
                                (item) =>
                                  `<option value="${item.id}" ${item.id === athlete.id ? "selected" : ""}>${escapeHtml(item.name)}</option>`
                              )
                              .join("")}
                          </select>
                        </div>
                      `
                      : `<input type="hidden" name="athleteId" value="${escapeHtml(athlete.id)}">`
                  }
                  <div class="full">
                    <label>Sesión</label>
                    <select name="sessionId">
                      ${sessions
                        .map(
                          (session) =>
                            `<option value="${session.id}">${escapeHtml(session.day)} · ${escapeHtml(session.turn)} · ${escapeHtml(session.title)}</option>`
                        )
                        .join("")}
                    </select>
                  </div>
                  <div>
                    <label>Estado</label>
                    <select name="status">
                      <option>Completado</option>
                      <option>Parcial</option>
                      <option>No realizado</option>
                    </select>
                  </div>
                  <div>
                    <label>RPE</label>
                    <input name="effort" type="number" min="1" max="10" value="7" required>
                  </div>
                  <div class="full">
                    <label>Notas</label>
                    <textarea name="notes" placeholder="Sensaciones, dolor, energía, observaciones"></textarea>
                  </div>
                </div>
                <div class="actions-row">
                  <button class="btn" type="submit">Guardar check-in</button>
                </div>
              </form>
            `
            : '<div class="empty-state">Necesitás una sesión cargada para registrar el check-in.</div>'
        }
      </section>

      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${state.ui.role === "athlete" ? "Tus registros" : "Historial del grupo"}</h2>
            <p class="panel-copy">Seguimiento de cumplimiento y sensación percibida.</p>
          </div>
          ${state.ui.role !== "athlete" && trainerAthletes.length ? renderQuickAthletes(trainerAthletes) : ""}
        </div>
        <div class="stack">
          ${
            checkins.length
              ? checkins
                  .map((checkin) => {
                    const athleteItem = getAthleteById(checkin.athleteId);
                    const session = state.sessions.find((item) => item.id === checkin.sessionId);
                    return `
                      <article class="feed-item">
                        <h3>${escapeHtml(athleteItem?.name || "Alumno")} · ${escapeHtml(session?.title || "Sesión")}</h3>
                        <p>${escapeHtml(checkin.status)} · RPE ${escapeHtml(checkin.effort)} · ${escapeHtml(formatDateTime(checkin.createdAt))}</p>
                        <p class="note-line">${escapeHtml(checkin.notes || "Sin observaciones.")}</p>
                      </article>
                    `;
                  })
                  .join("")
              : '<div class="empty-state">Todavía no hay check-ins para este recorte.</div>'
          }
        </div>
      </section>

      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${state.ui.role === "athlete" ? "Tu cumplimiento" : "Cumplimiento del grupo"}</h2>
            <p class="panel-copy">Lectura rápida para ajustar volumen, objetivos o descanso.</p>
          </div>
        </div>
        <div class="table-shell">
          <table class="table">
            <thead>
              <tr>
                <th>Alumno</th>
                <th>Disciplina</th>
                <th>Sesiones</th>
                <th>Completadas</th>
                <th>Adherencia</th>
              </tr>
            </thead>
            <tbody>
              ${
                (state.ui.role === "athlete" ? [athlete] : trainerAthletes)
                  .filter(Boolean)
                  .map((athleteItem) => {
                    const athleteSessions = getSessionsForAthlete(athleteItem.id);
                    const completed = getCheckinsForAthlete(athleteItem.id).filter((item) => item.status === "Completado").length;
                    return `
                      <tr>
                        <td>${escapeHtml(athleteItem.name)}</td>
                        <td>${escapeHtml(DISCIPLINE_META[athleteItem.discipline].label)}</td>
                        <td>${athleteSessions.length}</td>
                        <td>${completed}</td>
                        <td>${getAdherence(athleteItem.id)}%</td>
                      </tr>
                    `;
                  })
                  .join("") || '<tr><td colspan="5">Sin datos disponibles.</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function countDoubleTurns(sessions) {
  const map = new Map();
  sessions.forEach((session) => {
    map.set(session.day, (map.get(session.day) || 0) + 1);
  });
  return [...map.values()].filter((count) => count > 1).length;
}

function renderPanel() {
  let html = "";
  switch (state.ui.module) {
    case "overview":
      html = renderOverview();
      break;
    case "people":
      html = renderPeople();
      break;
    case "plan":
      html = renderPlan();
      break;
    case "database":
      html = renderDatabase();
      break;
    case "videos":
      html = renderVideos();
      break;
    case "tests":
      html = renderTests();
      break;
    case "goals":
      html = renderGoals();
      break;
    case "checkins":
      html = renderCheckins();
      break;
    default:
      html = renderOverview();
      break;
  }
  document.getElementById("panel").innerHTML = html;
  bindForms();
}

function render() {
  renderControls();
  renderMetrics();
  renderDisciplines();
  renderModules();
  renderPanel();
  syncHashModule();
}

function bindForms() {
  const trainerForm = document.getElementById("trainerForm");
  if (trainerForm) trainerForm.addEventListener("submit", handleTrainerSubmit);

  const athleteForm = document.getElementById("athleteForm");
  if (athleteForm) athleteForm.addEventListener("submit", handleAthleteSubmit);

  const sessionForm = document.getElementById("sessionForm");
  if (sessionForm) sessionForm.addEventListener("submit", handleSessionSubmit);

  const videoForm = document.getElementById("videoForm");
  if (videoForm) videoForm.addEventListener("submit", handleVideoSubmit);

  const testForm = document.getElementById("testForm");
  if (testForm) testForm.addEventListener("submit", handleTestSubmit);

  const goalForm = document.getElementById("goalForm");
  if (goalForm) {
    goalForm.addEventListener("submit", handleGoalSubmit);
    const milestoneSelect = goalForm.querySelector('select[name="months"]');
    if (milestoneSelect) {
      milestoneSelect.addEventListener("change", (event) => {
        updateState((draft) => {
          draft.ui.goalEditorMilestone = Number(event.target.value);
        });
      });
    }
  }

  const checkinForm = document.getElementById("checkinForm");
  if (checkinForm) checkinForm.addEventListener("submit", handleCheckinSubmit);

  const addExerciseButton = document.getElementById("addExerciseRow");
  if (addExerciseButton) {
    addExerciseButton.addEventListener("click", () => {
      const container = document.getElementById("exerciseRows");
      container.insertAdjacentHTML("beforeend", exerciseRowMarkup());
    });
  }
}

function handleTrainerSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  updateState((draft) => {
    const trainerId = uid("tr");
    draft.trainers.push({
      id: trainerId,
      name: data.get("name").toString().trim(),
      email: data.get("email").toString().trim(),
      city: data.get("city").toString().trim(),
      specialty: data.get("specialty").toString().trim(),
      status: "Activo",
    });
    draft.ui.selectedTrainerId = trainerId;
    draft.ui.selectedAthleteId = null;
  });
}

function handleAthleteSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const discipline = data.get("discipline").toString();
  updateState((draft) => {
    const athleteId = uid("ath");
    draft.athletes.push({
      id: athleteId,
      name: data.get("name").toString().trim(),
      trainerId: data.get("trainerId").toString(),
      discipline,
      level: data.get("level").toString(),
      focus: data.get("focus").toString().trim(),
      status: "Activa",
      objectives: buildObjectives(discipline),
    });
    draft.ui.selectedAthleteId = athleteId;
    draft.ui.selectedTrainerId = data.get("trainerId").toString();
  });
}

function collectExercises(form) {
  return [...form.querySelectorAll(".exercise-row")]
    .map((row) => {
      const name = row.querySelector('[name="exerciseName"]').value.trim();
      const prescription = row.querySelector('[name="exercisePrescription"]').value.trim();
      const weight = row.querySelector('[name="exerciseWeight"]').value.trim();
      return { name, prescription, weight };
    })
    .filter((exercise) => exercise.name && exercise.prescription);
}

async function handleSessionSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const exercises = collectExercises(form);
  if (!exercises.length) return;

  const sessionObj = {
    athleteId: data.get("athleteId").toString(),
    day: data.get("day").toString(),
    turn: data.get("turn").toString().trim(),
    start: data.get("start").toString(),
    title: data.get("title").toString().trim(),
    discipline: data.get("discipline").toString(),
    note: data.get("note").toString().trim(),
    exercises,
  };

  try {
    const response = await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sessionObj)
    });
    if (response.ok) {
      console.log('Sesión registrada en MySQL via Backend.');
    }
  } catch (err) {
    console.warn('API no conectada. Agregando solo a mock:', err);
  }

  updateState((draft) => {
    const owner = getAthleteById(sessionObj.athleteId);
    draft.sessions.push({
      id: uid("ses"),
      athleteId: sessionObj.athleteId,
      trainerId: owner?.trainerId || draft.ui.selectedTrainerId,
      ...sessionObj
    });
    draft.ui.selectedAthleteId = sessionObj.athleteId;
  });
}

function handleVideoSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  updateState((draft) => {
    const videoId = uid("vid");
    draft.videos.unshift({
      id: videoId,
      trainerId: draft.ui.selectedTrainerId,
      athleteId: data.get("athleteId").toString(),
      discipline: data.get("discipline").toString(),
      title: data.get("title").toString().trim(),
      url: data.get("url").toString().trim(),
      description: data.get("description").toString().trim(),
    });
    draft.ui.playingVideoId = videoId;
  });
}

function handleTestSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  updateState((draft) => {
    draft.tests.push({
      id: uid("test"),
      athleteId: draft.ui.selectedAthleteId,
      trainerId: draft.ui.selectedTrainerId,
      name: data.get("name").toString().trim(),
      detail: data.get("detail").toString().trim(),
      cadence: data.get("cadence").toString().trim(),
      metric: data.get("metric").toString().trim(),
      dueDate: data.get("dueDate").toString(),
      origin: "manual",
      status: "Pendiente",
    });
  });
}

function handleGoalSubmit(event) {
  event.preventDefault();
  if (state.ui.role === "athlete") return;
  const data = new FormData(event.currentTarget);
  const months = Number(data.get("months"));
  updateState((draft) => {
    const athlete = draft.athletes.find((item) => item.id === draft.ui.selectedAthleteId);
    if (!athlete) return;
    const goal = athlete.objectives.find((item) => item.months === months);
    if (!goal) return;
    goal.target = data.get("target").toString().trim();
    goal.focus = data.get("focus").toString().trim();
    goal.metric = data.get("metric").toString().trim();
    goal.progress = Math.max(0, Math.min(100, Number(data.get("progress")) || 0));
    draft.ui.goalEditorMilestone = months;
  });
}

function handleCheckinSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const athleteId = data.get("athleteId").toString();
  const sessionId = data.get("sessionId").toString();
  updateState((draft) => {
    const existing = draft.checkins.find(
      (checkin) => checkin.athleteId === athleteId && checkin.sessionId === sessionId
    );
    const payload = {
      athleteId,
      sessionId,
      status: data.get("status").toString(),
      effort: data.get("effort").toString(),
      notes: data.get("notes").toString().trim(),
      createdAt: new Date().toISOString(),
    };
    if (existing) {
      Object.assign(existing, payload);
    } else {
      draft.checkins.unshift({ id: uid("chk"), ...payload });
    }
    draft.ui.selectedAthleteId = athleteId;
  });
}

function handleActionClick(event) {
  const trigger = event.target.closest("[data-action]");
  if (!trigger) return;

  const action = trigger.dataset.action;

  if (action === "module") {
    updateState((draft) => {
      draft.ui.module = trigger.dataset.module;
    });
  }

  if (action === "pick-athlete") {
    updateState((draft) => {
      draft.ui.selectedAthleteId = trigger.dataset.athleteId;
    });
  }

  if (action === "play-video") {
    updateState((draft) => {
      draft.ui.playingVideoId = trigger.dataset.videoId;
    });
  }

  if (action === "remove-session") {
    const sessionId = trigger.dataset.sessionId;
    updateState((draft) => {
      draft.sessions = draft.sessions.filter((session) => session.id !== sessionId);
      draft.checkins = draft.checkins.filter((checkin) => checkin.sessionId !== sessionId);
    });
  }

  if (action === "adopt-test") {
    updateState((draft) => {
      draft.tests.push({
        id: uid("test"),
        athleteId: draft.ui.selectedAthleteId,
        trainerId: draft.ui.selectedTrainerId,
        name: trigger.dataset.name,
        detail: trigger.dataset.detail,
        cadence: trigger.dataset.cadence,
        metric: trigger.dataset.metric,
        dueDate: new Date().toISOString().slice(0, 10),
        origin: "system",
        status: "Pendiente",
      });
    });
  }

  if (action === "toggle-test") {
    const testId = trigger.dataset.testId;
    updateState((draft) => {
      const test = draft.tests.find((item) => item.id === testId);
      if (!test) return;
      test.status = test.status === "Completo" ? "Pendiente" : "Completo";
    });
  }

  if (action === "edit-goal") {
    updateState((draft) => {
      draft.ui.goalEditorMilestone = Number(trigger.dataset.months);
    });
  }

  if (action === "remove-exercise-row") {
    const row = trigger.closest(".exercise-row");
    const container = row?.parentElement;
    if (container && container.children.length > 1) {
      row.remove();
    }
  }
}

function handleScopeChange(event) {
  if (event.target.id === "roleSelect") {
    updateState((draft) => {
      draft.ui.role = event.target.value;
    });
  }

  if (event.target.id === "trainerSelect") {
    updateState((draft) => {
      draft.ui.selectedTrainerId = event.target.value;
      const athletes = getAthletesForTrainer(event.target.value);
      draft.ui.selectedAthleteId = athletes[0]?.id || null;
    });
  }

  if (event.target.id === "athleteSelect") {
    updateState((draft) => {
      draft.ui.selectedAthleteId = event.target.value;
    });
  }
}

let state;

(async function init() {
  state = await loadState();
  applyHashModule();
  syncUi();
  document.addEventListener("click", handleActionClick);
  document.addEventListener("change", handleScopeChange);
  render();
})();


/* Injected JS from plan_entrenamiento_6meses.html */
const TS=new Date(2026,3,6);
const MO=[{n:'Abril',m:3},{n:'Mayo',m:4},{n:'Junio',m:5},{n:'Julio',m:6},{n:'Agosto',m:7},{n:'Septiembre',m:8}];
const DN=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const MN=['','','','Abril','Mayo','Junio','Julio','Agosto','Septiembre'];

const PR={
  spk:[2.0,2.6,3.0,3.2,3.5,3.8],swm:[0.85,0.92,1.0,0.75],
  fnd:[[12,14,16,12],[14,16,18,14],[16,18,20,16],[17,19,21,17],[18,20,22,18],[20,22,25,20]],
  tmp:[8,9,10,11,12,13],btu:[25,30,35,40,44,48],bth:[30,35,40,45,48,52],
  bn:[100,102.5,105,107.5,110,112.5],cb:[100,102.5,105,108,110,112.5],sq:[110,113,116,120,123,127.5],
  iv:[{r:6,d:'800m',p:'4:30/km',rc:'90s'},{r:8,d:'800m',p:'4:25/km',rc:'90s'},
      {r:6,d:'1000m',p:'4:20/km',rc:'2min'},{r:5,d:'1200m',p:'4:15/km',rc:'2min'},
      {r:5,d:'1500m',p:'4:10/km',rc:'2:30'},{r:4,d:'2000m',p:'4:05/km',rc:'3min'}],
  py:[null,'Box jumps 3×5 + Jump squats 3×8','Depth jumps 3×5 + Flexiones explosivas 3×8',
      'Saltos horizontales 3×5 + Plyo push-ups 3×8','Drop jump 3×3 + Clap push-ups 3×6',
      'Complejo: sentadilla 3×3 @ 60% + salto vertical 3×5'],
  st:[19,27,32,34,37,40],rt:[80,90,100,108,115,120],bt:[200,250,300,340,370,400]
};

function r25(v){return Math.round(v/2.5)*2.5;}
function dow(d){const j=d.getDay();return j===0?6:j-1;}
function mi(d){return d.getMonth()-3;}
function wim(d){return Math.min(Math.floor((d.getDate()-1)/7),3);}
function isAct(d){return d>=TS;}

function stypes(date){
  if(!isAct(date))return[];
  const d=dow(date),m=mi(date);
  if(m<0||m>5)return[];
  if(d===5)return['rest'];if(d===6)return['fondo'];
  const w=wim(date);
  if(d===0||d===2||d===4)return w===3?['swim','test']:['swim','gym'];
  if(d===1||d===3)return['run','bike'];
  return[];
}

function swimW(m,w){
  const dist=Math.round(PR.spk[m]*PR.swm[w]*10)/10;
  const wu=Math.min(300+m*20,400),cd=200,main=Math.max(Math.round((dist*1000-wu-cd)/50)*50,200);
  if(w===3)return{title:`Natación ${dist}km`,note:'Descarga — nado continuo, foco en técnica de brazada.',secs:[{items:[['Continuo',`${dist}km @ zona 2`],['Foco','Entrada de mano, rotación y patada eficiente']]}]};
  const U=[100,200,300],RS=['15s','25s','30s'],PA=['moderado','controlado-fuerte','umbral'];
  return{title:`Natación ${dist}km`,note:`${['Base aeróbica','Progresión de series','Semana pico'][w]}`,
    secs:[{items:[['Calentamiento',`${wu}m mixto suave`],[`${Math.max(Math.round(main/U[w]),2)}×${U[w]}m libre`,`Ritmo ${PA[w]} · ${RS[w]} desc.`],['Vuelta calma',`${cd}m espalda suave`]]}]};
}

function gymW(m,w,day){
  const bn=PR.bn[m],cb=PR.cb[m],sq=PR.sq[m];
  const PCT=[0.75,0.80,0.86,0.65],S=[4,4,4,3],R=[8,8,6,10];
  const bwS=m>=1?3:2,py=PR.py[m],p=PCT[w],sc=Math.round(p*100);

  // Derived weights
  const bp=r25(bn*p),bi2=r25(bn*p*.87),ap=r25(bn*.24);       // pecho
  const sp=r25(bn*p*.55),lat=r25(4+m*1.5),frt=r25(3+m*1);    // hombros
  const fr=r25(bn*p*.43),ext=r25(bn*p*.28),dip=r25(bn*p*.15); // tríceps
  const cp=r25(cb*p),rw=r25(cb*p*.87),jl=r25(cb*p*.91);       // espalda
  const fp=r25(cb*p*.38),rm=r25(bn*p*.35);                     // face pull, remo 1 brazo
  const cu=r25(bn*p*.45),cm2=r25(cu*.42),cc=r25(cu*.38);       // bíceps
  const sq2=r25(sq*p),pr2=r25(sq*p*1.78),rdl=r25(sq*p*.82);   // piernas
  const ht=r25(sq*p*1.3),gem=r25(sq*p*.35);                    // hip thrust, gemelos

  // ── TEST WEEK ───────────────────────────────────────────────
  if(w===3){
    if(day===0)return{isTest:true,title:'Test Fuerza — Pecho + Hombros',
      note:`Evaluación mensual. Meta: superar ${bn}kg en press banca y ${r25(bn*.55)}kg en press militar.`,
      secs:[
        {label:'Calentamiento + rampa (pecho)',items:[
          ['Activación general','15min movilidad + activación pectoral'],
          ['Rampa banca',`Barra → ${r25(bn*.6)} → ${r25(bn*.72)} → ${r25(bn*.82)} → ${r25(bn*.9)} → ${r25(bn*.95)}kg`]]},
        {label:'Tests principales',items:[
          ['1RM press banca plano',`Meta: superar ${bn}kg`],
          ['1RM press militar mancuernas',`Meta: superar ${r25(bn*.55)}kg`]]},
        {label:'Complementario',items:[
          ['Press inclinado','3×10 @ 65%'],
          ['Elevaciones laterales','3×15 — técnica limpia']]},
        {label:'Peso corporal — anotá las reps',items:[
          ['Flexiones hasta la falla','2 series — registrá',true],
          ['Dominadas agarre neutro','2 series — registrá',true]]}]};

    if(day===2)return{isTest:true,title:'Test Fuerza — Espalda + Bíceps',
      note:`Meta: superar ${cb}kg en polea y máximo personal de dominadas.`,
      secs:[
        {label:'Calentamiento + rampa',items:[
          ['Activación general','15min movilidad'],
          ['Rampa polea pecho',`Hasta ${r25(cb*.94)}kg`]]},
        {label:'Tests principales',items:[
          ['1RM polea pecho agarre ancho',`Meta: superar ${cb}kg`]]},
        {label:'Peso corporal — anotá las reps',items:[
          ['Dominadas agarre prono ancho — MÁX','Máximo de reps — registrá',true],
          ['Dominadas agarre supino cerrado — MÁX','Máximo de reps',true]]},
        {label:'Complementario',items:[
          ['Curl bíceps con barra','3×10 @ 65%'],
          ['Face pulls','3×15 — hombro posterior']]}]};

    if(day===4)return{isTest:true,title:'Test Fuerza — Piernas + Explosividad',
      note:`Meta: superar ${sq}kg en sentadilla. Registrá el salto vertical para medir potencia.`,
      secs:[
        {label:'Calentamiento + rampa',items:[
          ['Activación general','15min movilidad cadera/tobillo'],
          ['Rampa sentadilla',`Barra → ${r25(sq*.6)} → ${r25(sq*.72)} → ${r25(sq*.84)} → ${r25(sq*.92)} → ${r25(sq*.97)}kg`]]},
        {label:'Tests fuerza',items:[
          ['1RM sentadilla libre',`Meta: superar ${sq}kg`],
          ['1RM Romanian Deadlift',`Referencia: ~${r25(sq*.82)}kg`]]},
        {label:'Test explosividad',items:[
          ['Salto vertical — MÁX','3 intentos — anotá el mejor (cm)']]},
        {label:'Peso corporal — anotá las reps',items:[
          ['Sentadillas sin peso — MÁX','Máximo de reps',true],
          ['Flexiones — MÁX','Máximo de reps',true]]},
        {label:'Core — evaluación',items:[
          ['Plancha frontal','Tiempo máximo sostenido — anotá'],
          ['Elevación de piernas colgado — MÁX','Máximo de reps limpias']]}]};
  }

  // ── LUNES — PECHO + HOMBROS + TRÍCEPS (Push) ────────────────
  if(day===0){
    return{title:'Pecho + Hombros + Tríceps',
      note:`PUSH · Semana ${w+1} · ${sc}% · ${S[w]}×${R[w]} — Compound + aislación + hombros completos`,
      secs:[
        {label:`Pecho · ${sc}% · ${S[w]}×${R[w]}`,items:[
          ['Press banca plano',`${S[w]}×${R[w]} @ ${bp}kg`],
          ['Press banca inclinado',`${S[w]}×${R[w]} @ ${bi2}kg`],
          ['Aperturas mancuernas plano',`3×${R[w]+2} @ ${ap}kg c/u`],
          ['Cable crossover o contractura',`3×${R[w]+2} — rango completo`]]},
        {label:`Hombros · ${sc}% · ${S[w]}×${R[w]}`,items:[
          ['Press militar mancuernas',`${S[w]}×${R[w]} @ ${sp}kg c/u`],
          ['Elevaciones laterales',`3×${12+w*2} @ ${lat}kg c/u`],
          ['Elevaciones frontales alternas',`3×${10+w*2} @ ${r25(lat*.7)}kg c/u`],
          ['Pájaro (hombro posterior)',`3×${12+w*2} @ ${r25(lat*.6)}kg c/u`]]},
        {label:`Tríceps · ${sc}%`,items:[
          ['Press francés con barra EZ',`${S[w]}×${R[w]} @ ${fr}kg`],
          ['Extensiones en polea alta',`3×${R[w]+2} @ ${ext}kg`],
          ...(m>=2?[['Dips en paralelas',`3×${R[w]} — peso corporal`]]:[])]},
        ...(py&&w<3?[{label:'Pliometría',items:[['Ejercicio del mes',py]]}]:[]),
        {label:'Peso corporal — hasta la falla',items:[
          ['Flexiones de brazo',`${bwS} series · desc. ${w<2?'2min':'90s'}`,true],
          ['Dominadas agarre neutro',`${bwS} series · desc. ${w<2?'2min':'90s'}`,true]]}]};}

  // ── MIÉRCOLES — ESPALDA + BÍCEPS + HOMBRO POSTERIOR (Pull) ──
  if(day===2){
    return{title:'Espalda + Bíceps + Hombro Posterior',
      note:`PULL · Semana ${w+1} · ${sc}% · ${S[w]}×${R[w]} — Estructura completa de tracción`,
      secs:[
        {label:`Espalda · ${sc}% · ${S[w]}×${R[w]}`,items:[
          ['Polea pecho agarre ancho',`${S[w]}×${R[w]} @ ${cp}kg`],
          ['Remo en polea baja agarre neutro',`${S[w]}×${R[w]} @ ${rw}kg`],
          ['Jalón agarre cerrado supino',`3×${R[w]} @ ${jl}kg`],
          ['Remo unilateral mancuerna',`3×${R[w]} @ ${rm}kg c/brazo`],
          ['Pull-over en polea',`3×${R[w]+2} @ ${r25(cp*.45)}kg`]]},
        {label:`Hombro posterior + cuello escapular`,items:[
          ['Face pulls en polea',`3×${12+w*2} @ ${fp}kg`],
          ['Elevaciones en W (rear delt)',`3×${12+w*2} @ ${r25(lat*.55)}kg c/u`]]},
        {label:`Bíceps · ${sc}%`,items:[
          ['Curl bíceps con barra recta',`${S[w]}×${R[w]} @ ${cu}kg`],
          ['Curl martillo mancuerna',`3×${R[w]+2} @ ${cm2}kg c/u`],
          ['Curl concentrado en banco',`3×${R[w]+2} @ ${cc}kg c/brazo`],
          ['Curl en polea baja',`3×${R[w]+2} @ ${r25(cu*.55)}kg`]]},
        ...(py&&w<3?[{label:'Pliometría',items:[['Ejercicio del mes',py]]}]:[]),
        {label:'Peso corporal — hasta la falla',items:[
          ['Dominadas agarre prono ancho',`${bwS} series · desc. ${w<2?'2min':'90s'}`,true],
          ['Dominadas agarre supino cerrado',`${bwS} series · desc. ${w<2?'2min':'90s'}`,true]]}]};}

  // ── VIERNES — PIERNAS + CORE COMPLETO ───────────────────────
  if(day===4){
    const plankT=30+m*8+w*10,crunchR=15+m*2+w*3,legR=10+m*1+w*2,twistR=16+m*2+w*2;
    return{title:'Piernas + Core completo',
      note:`LEGS · Semana ${w+1} · ${sc}% · ${S[w]}×${R[w]} — Estructura de tren inferior + core funcional`,
      secs:[
        {label:`Piernas · ${sc}% · ${S[w]}×${R[w]}`,items:[
          ['Sentadilla libre',`${S[w]}×${R[w]} @ ${sq2}kg`],
          ['Prensa 45°',`${S[w]}×${R[w]+2} @ ${pr2}kg`],
          ['Romanian Deadlift (RDL)',`${S[w]}×${R[w]} @ ${rdl}kg`],
          ['Hip thrust con barra',`${S[w]}×${R[w]} @ ${ht}kg`],
          ['Extensiones cuádriceps',`3×${R[w]+2}`],
          ['Curl femoral acostado',`3×${R[w]+2}`],
          ['Gemelos de pie (máquina o barra)',`4×15 @ ${gem}kg`],
          ['Gemelos sentado',`3×20 — tempo 2-1-2`]]},
        ...(py&&w<3?[{label:'Pliometría',items:[['Ejercicio del mes',py]]}]:[]),
        {label:'Peso corporal — hasta la falla',items:[
          ['Sentadillas sin peso',`${bwS} series · desc. ${w<2?'2min':'90s'}`,true],
          ['Flexiones de brazo',`${bwS} series · desc. ${w<2?'2min':'90s'}`,true],
          ...(m>=3?[['Dominadas (agarre libre)','2 series · falla total',true]]:[])]},
        {label:'Core — circuito funcional',items:[
          ['Plancha frontal',`3×${plankT}s`],
          ['Plancha lateral (c/lado)',`3×${Math.round(plankT*.7)}s`],
          ['Crunch con peso (disco)',`3×${crunchR} @ ${r25(5+m*2.5)}kg`],
          ['Elevación de piernas colgado',`3×${legR}`],
          ['Russian twist con disco',`3×${twistR} @ ${r25(5+m*1.5)}kg`],
          ['Rueda abdominal',`3×${8+m+w*2} reps`],
          ['Dead bug',`3×${8+m} (c/lado)`]]}]};}
}

function runW(m,w,day){
  if(day===1){const iv=PR.iv[m];
    return{title:'Running — Intervalos',note:`Calentamiento 10min + enfriamiento 5min. Esfuerzo 7-8/10.`,
      secs:[{items:[['Calentamiento','10min trote suave'],[`${iv.r}×${iv.d}`,`@ ${iv.p} · rec. ${iv.rc} trote`],['Vuelta calma','5min trote + estiramiento']]}]};}
  const km=w===3?Math.max(PR.tmp[m]-2,6):PR.tmp[m]+Math.max(0,w-1);
  return{title:'Running — Tempo',note:`Esfuerzo sostenido 6-7/10. Total ~${km+3}km.`,
    secs:[{items:[['Calentamiento','10min trote suave'],[`${km}km tempo`,`@ ${['5:10/km','5:00/km','4:50/km','5:20/km'][w]} continuo`],['Vuelta calma','5min trote']]}]};}

function bikeW(m,w,day){
  const base=day===1?PR.btu[m]:PR.bth[m];
  const km=w===3?Math.round(base*.7):Math.round(base*(.85+w*.075));
  if(w===0)return{title:`Bici Z2 — ${km}km`,note:'Fondo aeróbico, zona 2 todo el recorrido.',secs:[{items:[[`${km}km continuo`,'@ zona 2'],['Cadencia','80-90 rpm']]}]};
  if(w===3)return{title:`Bici descarga — ${km}km`,note:'Activación sin fatiga.',secs:[{items:[[`${km}km continuo`,'@ zona 1-2 — muy cómodo'],['Cadencia','85-90 rpm']]}]};
  if(day===1&&w===1)return{title:`Bici bloques Z3 — ${km}km`,note:'Intervalos aeróbico-intensos.',secs:[{items:[['5km calentamiento','Zona 2'],[`3×${Math.round(km*.14)}km @ Z3`,'Rec. 3min Z2'],[`Hasta ${km}km`,'Zona 2']]}]};
  if(day===1&&w===2)return{title:`Bici acelerones — ${km}km`,note:'Potencia y capacidad anaeróbica corta.',secs:[{items:[['10min calentamiento','Zona 2'],[`${6+m}×30s sprint`,'Rec. 90s Z1'],[`Hasta ${km}km`,'Zona 2']]}]};
  if(day===3&&w===1)return{title:`Bici mixta Z2/Z3 — ${km}km`,note:'Bloques alternados.',secs:[{items:[[`${Math.round(km*.5)}km`,'Zona 2'],[`2×${Math.round(km*.18)}km`,'@ Z3 · rec. 5min'],[`Hasta ${km}km`,'Zona 2']]}]};
  return{title:`Bici fondo — ${km}km`,note:'Distancia pico de la semana.',secs:[{items:[[`${Math.round(km*.55)}km`,'@ zona 2'],[`${km-Math.round(km*.55)}km`,'@ zona 2-3 alternado']]}]};}

function fondoW(m,w){
  const km=PR.fnd[m][w];
  return{title:`Fondo — ${km}km`,note:'Zona 2 completamente conversacional. Volumen sobre velocidad.',
    secs:[{items:[[`${km}km continuo`,`@ ${['5:30-6:00/km','5:30-5:45/km','5:30-5:45/km','5:45-6:00/km'][w]}`],
          ['Ritmo','Zona 2 — podés hablar fácil toda la corrida'],
          ...(km>=15?[['Nutrición',`Gel al km ${Math.round(km*.5)} y km ${Math.round(km*.75)}`]]:km>=10?[['Hidratación','Gel o banana al km 8']]:[])]}]};}

// Returns array of session objects for a date
function getWkt(date){
  if(!isAct(date))return null;
  const m=mi(date),w=wim(date),d=dow(date),types=stypes(date);
  if(!types.length||types[0]==='rest')return null;
  const sess=[];
  if(types.includes('swim')){const s=swimW(m,w);sess.push({type:'swim',title:s.title,hora:'7:00 am',note:s.note,secs:s.secs});}
  if(types.includes('gym')||types.includes('test')){const g=gymW(m,w,d);if(g)sess.push({type:g.isTest?'test':'gym',title:g.title,hora:'7:00 pm',note:g.note,secs:g.secs,isTest:g.isTest});}
  if(types.includes('run')){
    const r=runW(m,w,d);sess.push({type:'run',title:r.title,hora:'7:00 am',note:r.note,secs:r.secs});
    const b=bikeW(m,w,d);sess.push({type:'bike',title:b.title,hora:'8:00 pm',note:b.note,secs:b.secs});}
  if(types.includes('fondo')){const f=fondoW(m,w);sess.push({type:'fondo',title:f.title,hora:'Mañana',note:f.note,secs:f.secs});}
  return sess;
}

const spC={swim:'sp-sw',gym:'sp-gy',run:'sp-ru',bike:'sp-bk',fondo:'sp-fo',test:'sp-te'};
const bgC={swim:'bg-sw',gym:'bg-gy',run:'bg-ru',bike:'bg-bk',fondo:'bg-fo',test:'bg-te'};
const LBL={swim:'Natación',gym:'Gimnasio',run:'Running',bike:'Bici',fondo:'Fondo',test:'Test Fuerza'};
const S_LBL={swim:'Nat',gym:'Gym',run:'Run',bike:'Bici',fondo:'Fondo',test:'Test'};
const SNAME={swim:'Natación',gym:'Gimnasio',run:'Running',bike:'Bici',fondo:'Fondo',test:'Test Fuerza'};

// State
let cm=0;        // current month index
let selDate=null; // selected date
let selType=null; // selected activity type (null = show all)

function rTabs(){
  document.getElementById('mts').innerHTML=MO.map((m,i)=>
    `<button class="mt${i===cm?' on':''}" onclick="setCM(${i})">${m.n}</button>`).join('');
}

function rVols(){
  const sv=PR.st[cm],rv=PR.rt[cm],bv=PR.bt[cm];
  const si=cm>0?PR.st[cm-1]:14,ri=cm>0?PR.rt[cm-1]:65,bi=cm>0?PR.bt[cm-1]:155;
  document.getElementById('vols').innerHTML=
    `<span class="vc">🏊 Natación: ${sv}km${cm>0?' (+'+( sv-si)+'km)':''}</span>`+
    `<span class="vc">🏃 Running: ${rv}km${cm>0?' (+'+(rv-ri)+'km)':''}</span>`+
    `<span class="vc">🚴 Bici: ${bv}km${cm>0?' (+'+(bv-bi)+'km)':''}</span>`+
    (cm===5?`<span class="vc g">✓ Meta alcanzada</span>`:`<span class="vc">Progreso: ${Math.round(cm/5*100)}%</span>`);
}

function rCal(){
  const{m}=MO[cm];
  const first=new Date(2026,m,1),last=new Date(2026,m+1,0),sdow=dow(first);
  let h='';
  for(let i=0;i<sdow;i++)h+='<div class="cc x"></div>';
  for(let d=1;d<=last.getDate();d++){
    const date=new Date(2026,m,d),types=stypes(date),active=isAct(date);
    const isRest=types.includes('rest');
    const isT=wim(date)===3&&(types.includes('gym')||types.includes('test'));
    const isDaySel=selDate&&date.toDateString()===selDate.toDateString();
    let cls='cc';
    if(!active)cls+=' pre';
    else if(isRest)cls+=' rest';
    if(isT&&active&&!isRest)cls+=' tw';
    if(isDaySel)cls+=' day-sel';
    const actTypes=types.filter(t=>t!=='rest');
    // Day number — click = select whole day
    const numClick=active&&!isRest?`onclick="selectDay(${d},event)"`:'' ;
    // Pill for each activity
    const pills=actTypes.map(t=>{
      const isActSel=isDaySel&&selType===t;
      return`<span class="sp ${spC[t]}${isActSel?' act-sel':''}" onclick="selectAct(${d},'${t}',event)"><span class="sp-txt-d">${LBL[t]}</span><span class="sp-txt-m">${S_LBL[t]}</span></span>`;
    }).join('');
    const restLbl=isRest?'<span class="sp sp-rs"><span class="sp-txt-d">Descanso</span><span class="sp-txt-m">Desc</span></span>':'';
    h+=`<div class="${cls}"><div class="cn"${numClick?` ${numClick} style="cursor:pointer;"`:''}>${d}</div>${active&&!isRest?pills:restLbl}</div>`;
  }
  document.getElementById('cg').innerHTML=h;
}

function rDetail(){
  const el=document.getElementById('dp');
  if(!selDate){el.style.display='none';return;}
  const sessions=getWkt(selDate);
  if(!sessions){el.style.display='none';return;}

  // Filter sessions if an activity is selected
  const toShow=selType?sessions.filter(s=>s.type===selType):sessions;
  if(!toShow.length){el.style.display='none';return;}

  const w=wim(selDate),isT=w===3&&toShow.some(s=>s.isTest);
  const actLabel=selType?`<span class="dp-act-badge ${bgC[selType]||'bg-gy'}">${SNAME[selType]}</span>`:'';

  let h=`<div class="dp-head">
    <div class="dp-left">
      <div class="dp-date">${DN[dow(selDate)]} ${selDate.getDate()} de ${MN[selDate.getMonth()]}</div>
      <div class="dp-week">Semana ${w+1} del mes${selType?' · '+SNAME[selType]:isT?' · Semana de evaluación':''}</div>
    </div>
    ${actLabel}
    <button class="close-btn" onclick="clearSel()">✕ Cerrar</button>
  </div>`;

  if(isT&&!selType)h+=`<div class="test-banner">⚡ Semana de test mensual — registrá 1RM y máximos de dominadas, flexiones y salto vertical para ajustar las cargas del mes siguiente.</div>`;
  if(isT&&selType==='test')h+=`<div class="test-banner">⚡ Test mensual — evaluá tu 1RM y registrá los resultados para calibrar el próximo mes.</div>`;

  toShow.forEach((s,i)=>{
    h+=`<div class="sblock">
      <span class="sbadge ${bgC[s.type]||'bg-gy'}">${LBL[s.type]} <span class="hora">· ${s.hora}</span></span>
      <div class="stitle">${s.title}</div>`;
    if(s.note)h+=`<div class="snote">${s.note}</div>`;
    (s.secs||[]).forEach(sec=>{
      if(sec.label)h+=`<div class="seclabel">${sec.label}</div>`;
      h+='<ul class="elist">';
      (sec.items||[]).forEach(item=>{
        if(!item)return;
        const bw=item[2];
        h+=`<li class="erow${bw?' bw':''}">
          <span class="ename">${item[0]}${bw?`<span class="ftag">falla</span>`:''}</span>
          <span class="edesc">${item[1]||''}</span>
        </li>`;
      });
      h+='</ul>';
    });
    h+='</div>';
  });

  el.innerHTML=h;
  el.style.display='block';
  setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'nearest'}),100);
}

// Select whole day (show all sessions)
function selectDay(d,e){
  if(e)e.stopPropagation();
  const date=new Date(2026,MO[cm].m,d);
  if(selDate&&date.toDateString()===selDate.toDateString()&&!selType){
    selDate=null;selType=null;
  } else {
    selDate=date;selType=null;
  }
  rCal();rDetail();
}

// Select specific activity on a day
function selectAct(d,type,e){
  if(e)e.stopPropagation();
  const date=new Date(2026,MO[cm].m,d);
  const sameDay=selDate&&date.toDateString()===selDate.toDateString();
  if(sameDay&&selType===type){
    // Deselect activity but keep day selected
    selType=null;
  } else {
    selDate=date;selType=type;
  }
  rCal();rDetail();
}

function clearSel(){selDate=null;selType=null;rCal();rDetail();}

function setCM(i){cm=i;selDate=null;selType=null;window.initAthleteCalendar = function() { cm=0;selDate=null;selType=null; rTabs();rVols();rCal(); };
window.setCM = setCM;
window.selectDay = selectDay;
window.selectAct = selectAct;
window.clearSel = clearSel;rDetail();}

rTabs();rVols();rCal();