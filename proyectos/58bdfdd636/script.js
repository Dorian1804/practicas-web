/* ============================================================
   script.js — Gestor de Gastos
   Maneja la interacción del usuario y comunicación con el backend
   ============================================================ */

// ---- Referencias al DOM ----
const inputDescripcion = document.getElementById('inputDescripcion');
const inputMonto       = document.getElementById('inputMonto');
const btnAgregar       = document.getElementById('btnAgregar');
const totalAcumulado   = document.getElementById('totalAcumulado');
const listaGastos      = document.getElementById('listaGastos');
const errorMonto       = document.getElementById('errorMonto');
const emptyMsg         = document.getElementById('emptyMsg');

// ====================================================
// Al cargar la página: obtener gastos existentes
// ====================================================
document.addEventListener('DOMContentLoaded', () => {
  cargarGastos();
});

// ====================================================
// Evento: clic en botón "Añadir Gasto"
// ====================================================
btnAgregar.addEventListener('click', () => {
  agregarGasto();
});

// ====================================================
// Evento: presionar Enter en cualquier campo del form
// ====================================================
[inputDescripcion, inputMonto].forEach(input => {
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') agregarGasto();
  });
});

// ====================================================
// Ocultar error al escribir en el campo monto
// ====================================================
inputMonto.addEventListener('input', () => {
  errorMonto.style.display = 'none';
  inputMonto.style.borderColor = '';
});

// ====================================================
// Función: validar y enviar gasto al backend
// ====================================================
function agregarGasto() {
  const descripcion = inputDescripcion.value.trim();
  const monto       = parseFloat(inputMonto.value);

  // --- Validaciones ---
  if (!descripcion) {
    inputDescripcion.focus();
    inputDescripcion.style.borderColor = '#e5534b';
    setTimeout(() => { inputDescripcion.style.borderColor = ''; }, 1500);
    return;
  }

  if (isNaN(monto) || monto < 0.01) {
    errorMonto.style.display = 'block';
    inputMonto.style.borderColor = '#e5534b';
    inputMonto.focus();
    return;
  }

  // --- Deshabilitar botón mientras se procesa ---
  btnAgregar.disabled = true;
  btnAgregar.textContent = 'Guardando…';

  // --- Preparar datos para enviar ---
  const formData = new FormData();
  formData.append('descripcion', descripcion);
  formData.append('monto', monto.toFixed(2));

  // --- Llamada al backend con fetch ---
  fetch('guardar_gasto.php', {
    method: 'POST',
    body: formData
  })
  .then(res => res.json())
  .then(data => {
    if (data.exito) {
      // Limpiar campos
      inputDescripcion.value = '';
      inputMonto.value       = '';
      errorMonto.style.display = 'none';

      // Recargar el historial y el total
      cargarGastos();
    } else {
      alert('Error al guardar: ' + (data.mensaje || 'Error desconocido'));
    }
  })
  .catch(err => {
    alert('No se pudo conectar con el servidor.\n' + err);
  })
  .finally(() => {
    btnAgregar.disabled    = false;
    btnAgregar.textContent = 'Añadir Gasto';
  });
}

// ====================================================
// Función: obtener gastos desde el backend y renderizar
// ====================================================
function cargarGastos() {
  fetch('obtener_gastos.php')
  .then(res => res.json())
  .then(data => {
    if (data.exito) {
      renderizarGastos(data.gastos, data.total);
    }
  })
  .catch(err => {
    console.error('Error al cargar gastos:', err);
  });
}

// ====================================================
// Función: renderizar tarjetas en el historial
// ====================================================
function renderizarGastos(gastos, total) {
  // Actualizar total acumulado
  totalAcumulado.textContent = '$' + parseFloat(total).toFixed(2);

  // Limpiar lista actual
  listaGastos.innerHTML = '';

  if (gastos.length === 0) {
    // Mostrar mensaje vacío
    const p = document.createElement('p');
    p.className = 'empty-msg';
    p.textContent = 'No hay gastos registrados aún.';
    listaGastos.appendChild(p);
    return;
  }

  // Los gastos vienen ordenados DESC desde el backend (más reciente primero = "pila")
  gastos.forEach(gasto => {
    const card = document.createElement('div');
    card.className = 'gasto-card';

    card.innerHTML = `
      <p class="gasto-concepto">${escapeHtml(gasto.descripcion)}</p>
      <p class="gasto-fecha">${gasto.fecha_registro}</p>
      <p class="gasto-monto">-$${parseFloat(gasto.monto).toFixed(2)}</p>
    `;

    listaGastos.appendChild(card);
  });
}

// ====================================================
// Utilidad: escapar HTML para evitar XSS
// ====================================================
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
