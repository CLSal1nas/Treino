const fs = require('fs');

const planHtml = fs.readFileSync('plan_entrenamiento_6meses.html', 'utf8');

const styleMatch = planHtml.match(/<style>([\s\S]*?)<\/style>/);
const css = styleMatch ? styleMatch[1].trim() : '';

const scriptMatch = planHtml.match(/<script>([\s\S]*?)<\/script>/);
let js = scriptMatch ? scriptMatch[1].trim() : '';

// Remove the rTabs();... execution from JS so it doesn't run automatically on load
js = js.replace('rTabs();rVols();rCal();', 'window.initAthleteCalendar = function() { cm=0;selDate=null;selType=null; rTabs();rVols();rCal(); };\nwindow.setCM = setCM;\nwindow.selectDay = selectDay;\nwindow.selectAct = selectAct;\nwindow.clearSel = clearSel;');

fs.appendFileSync('app.css', '\n\n/* Injected from plan_entrenamiento_6meses.html */\n' + css);

let appJs = fs.readFileSync('app.js', 'utf8');

// Also inject the athlete HTML template
const athleteTemplate = `
function renderAthleteTrainingPlan() {
  setTimeout(() => window.initAthleteCalendar && window.initAthleteCalendar(), 50);
  return \`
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
  \`;
}
`;

appJs = appJs.replace('function renderPlan() {', athleteTemplate + '\nfunction renderPlan() {');

// Rewrite the athlete block inside renderPlan
const athleteCheckStr = `\n      <section class="panel-shell \${state.ui.role !== "athlete" ? "span-2" : "span-2"}">`;
if (appJs.includes(athleteCheckStr)) {
  const replaceWith = `
      \${state.ui.role === "athlete" ? renderAthleteTrainingPlan() : \`
      <section class="panel-shell span-2">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">\${athlete ? \`Semana de \${escapeHtml(athlete.name)}\` : "Semana"}</h2>
            <p class="panel-copy">Plan diario por días, semanas y todos los turnos necesarios.</p>
          </div>
          \${trainerAthletes.length ? renderQuickAthletes(trainerAthletes) : ""}
        </div>
        <div class="week-grid">\${weekColumns}</div>
      </section>\`}
  `;
  
  // replace from athleteCheckStr to the end of that section. 
  // We know the structure:
  // <section ... panel-shell ... >
  // ...
  // <div class="week-grid">${weekColumns}</div>
  // </section>
  
  const toReplaceRegex = /<section class="panel-shell \$\{state\.ui\.role !== "athlete" \? "span-2" : "span-2"\}">([\s\S]*?)<div class="week-grid">\$\{weekColumns\}<\/div>\s*<\/section>/;
  
  appJs = appJs.replace(toReplaceRegex, replaceWith);
}

// Append the js logic
appJs += '\n\n/* Injected JS from plan_entrenamiento_6meses.html */\n' + js;

fs.writeFileSync('app.js', appJs);

