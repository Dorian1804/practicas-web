/* =========================================================
   TaskFlow SPA
   - Enrutamiento basado en Hash (#tablero / #metricas)
   - Persistencia de datos en un archivo JSON local
     (tasks.json), leído/escrito mediante localStorage,
     ya que un navegador no puede escribir directamente en
     el sistema de archivos del servidor sin backend.
   ========================================================= */

const STORAGE_KEY = "taskflow_tasks_json";

/* ---------------------------------------------------------
   Capa de persistencia (simula un archivo JSON)
   --------------------------------------------------------- */
function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error leyendo tasks.json:", e);
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks, null, 2));
}

let tasks = loadTasks();

/* ---------------------------------------------------------
   Utilidades
   --------------------------------------------------------- */
function generarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function crearTarea(titulo, prioridad) {
  return {
    id: generarId(),
    titulo: titulo.trim(),
    prioridad: prioridad, // "baja" | "media" | "alta"
    estado: "pendiente",  // "pendiente" | "progreso" | "terminado"
  };
}

/* ---------------------------------------------------------
   Referencias al DOM
   --------------------------------------------------------- */
const form = document.getElementById("task-form");
const inputTitulo = document.getElementById("task-title");
const selectPrioridad = document.getElementById("task-priority");

const listaPendiente = document.getElementById("list-pendiente");
const listaProgreso = document.getElementById("list-progreso");
const listaTerminado = document.getElementById("list-terminado");

const countPendiente = document.getElementById("count-pendiente");
const countProgreso = document.getElementById("count-progreso");
const countTerminado = document.getElementById("count-terminado");

const viewTablero = document.getElementById("view-tablero");
const viewMetricas = document.getElementById("view-metricas");
const navLinks = document.querySelectorAll(".nav-link");

const metricTotal = document.getElementById("metric-total");
const metricPendientes = document.getElementById("metric-pendientes");
const metricCurso = document.getElementById("metric-curso");
const metricCompletadas = document.getElementById("metric-completadas");

/* ---------------------------------------------------------
   Render del tablero
   --------------------------------------------------------- */
function crearElementoTarea(tarea) {
  const card = document.createElement("div");
  card.className = `task-card prioridad-${tarea.prioridad}`;
  card.dataset.id = tarea.id;

  const titulo = document.createElement("div");
  titulo.className = "task-title";
  titulo.textContent = tarea.titulo;
  card.appendChild(titulo);

  const acciones = document.createElement("div");
  acciones.className = "task-actions";

  if (tarea.estado === "progreso") {
    const btnIzq = document.createElement("button");
    btnIzq.className = "btn-action";
    btnIzq.textContent = "←";
    btnIzq.title = "Regresar a Por hacer";
    btnIzq.addEventListener("click", () => cambiarEstado(tarea.id, "pendiente"));
    acciones.appendChild(btnIzq);
  }

  if (tarea.estado === "pendiente" || tarea.estado === "progreso") {
    const btnDer = document.createElement("button");
    btnDer.className = "btn-action";
    btnDer.textContent = "→";
    btnDer.title = "Avanzar";
    btnDer.addEventListener("click", () => {
      const siguiente = tarea.estado === "pendiente" ? "progreso" : "terminado";
      cambiarEstado(tarea.id, siguiente);
    });
    acciones.appendChild(btnDer);
  }

  if (tarea.estado === "terminado") {
    const btnIzq = document.createElement("button");
    btnIzq.className = "btn-action";
    btnIzq.textContent = "←";
    btnIzq.title = "Regresar a En progreso";
    btnIzq.addEventListener("click", () => cambiarEstado(tarea.id, "progreso"));
    acciones.appendChild(btnIzq);
  }

  const btnEliminar = document.createElement("button");
  btnEliminar.className = "btn-action btn-delete";
  btnEliminar.textContent = "✕";
  btnEliminar.title = "Eliminar tarea";
  btnEliminar.addEventListener("click", () => eliminarTarea(tarea.id));
  acciones.appendChild(btnEliminar);

  card.appendChild(acciones);
  return card;
}

function renderTablero() {
  listaPendiente.innerHTML = "";
  listaProgreso.innerHTML = "";
  listaTerminado.innerHTML = "";

  const pendientes = tasks.filter((t) => t.estado === "pendiente");
  const progreso = tasks.filter((t) => t.estado === "progreso");
  const terminado = tasks.filter((t) => t.estado === "terminado");

  const listas = [
    { data: pendientes, contenedor: listaPendiente },
    { data: progreso, contenedor: listaProgreso },
    { data: terminado, contenedor: listaTerminado },
  ];

  listas.forEach(({ data, contenedor }) => {
    if (data.length === 0) {
      const vacio = document.createElement("div");
      vacio.className = "empty-msg";
      vacio.textContent = "Sin tareas";
      contenedor.appendChild(vacio);
    } else {
      data.forEach((tarea) => contenedor.appendChild(crearElementoTarea(tarea)));
    }
  });

  countPendiente.textContent = pendientes.length;
  countProgreso.textContent = progreso.length;
  countTerminado.textContent = terminado.length;
}

/* ---------------------------------------------------------
   Render de métricas
   --------------------------------------------------------- */
function renderMetricas() {
  const total = tasks.length;
  const pendientes = tasks.filter((t) => t.estado === "pendiente").length;
  const enCurso = tasks.filter((t) => t.estado === "progreso").length;
  const completadas = tasks.filter((t) => t.estado === "terminado").length;
  const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

  metricTotal.textContent = total;
  metricPendientes.textContent = pendientes;
  metricCurso.textContent = enCurso;
  metricCompletadas.textContent = `${completadas} (${porcentaje}%)`;
}

function render() {
  renderTablero();
  renderMetricas();
}

/* ---------------------------------------------------------
   Acciones sobre tareas
   --------------------------------------------------------- */
function agregarTarea(titulo, prioridad) {
  tasks.push(crearTarea(titulo, prioridad));
  saveTasks(tasks);
  render();
}

function cambiarEstado(id, nuevoEstado) {
  const tarea = tasks.find((t) => t.id === id);
  if (!tarea) return;
  tarea.estado = nuevoEstado;
  saveTasks(tasks);
  render();
}

function eliminarTarea(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks(tasks);
  render();
}

/* ---------------------------------------------------------
   Formulario (con validación de campo requerido)
   --------------------------------------------------------- */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const titulo = inputTitulo.value.trim();
  const prioridad = selectPrioridad.value;

  if (!titulo) {
    inputTitulo.reportValidity();
    return;
  }

  agregarTarea(titulo, prioridad);

  form.reset();
  selectPrioridad.value = "media"; // prioridad media predeterminada
  inputTitulo.focus();
});

/* ---------------------------------------------------------
   Enrutamiento basado en Hash (sin refrescar la página)
   --------------------------------------------------------- */
const rutas = {
  tablero: viewTablero,
  metricas: viewMetricas,
};

function navegar() {
  const hash = window.location.hash.replace("#", "") || "tablero";
  const ruta = rutas[hash] ? hash : "tablero";

  Object.entries(rutas).forEach(([nombre, seccion]) => {
    seccion.hidden = nombre !== ruta;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.route === ruta);
  });

  if (ruta === "metricas") {
    renderMetricas();
  }
}

window.addEventListener("hashchange", navegar);

/* ---------------------------------------------------------
   Inicialización
   --------------------------------------------------------- */
function init() {
  if (!window.location.hash) {
    window.location.hash = "#tablero";
  }
  navegar();
  render();
}

init();
