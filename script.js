const reservaForm = document.getElementById('reservaForm');
const tablaReservas = document.getElementById('tablaReservas');
const guardarBtn = document.getElementById('guardarBtn');
const cancelarBtn = document.getElementById('cancelarBtn');
const limpiarBtn = document.getElementById('limpiarBtn');

let reservas = [];
let editIndex = null;
let eliminarIndex = null;

// Validación de formulario
function validarFormulario() {
  const nombreInput = document.getElementById('nombre');
  const matriculaInput = document.getElementById('matricula');
  const actividadInput = document.getElementById('actividad');
  const fechaInput = document.getElementById('fecha');

  const nombre = nombreInput.value.trim();
  const matricula = matriculaInput.value.trim();
  const actividad = actividadInput.value;
  const fecha = fechaInput.value;

  let valido = true;

  // Validar nombre (solo letras y espacios)
  const nombreValido = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(nombre);
  if (!nombreValido || !nombre) {
    nombreInput.classList.add('is-invalid');
    valido = false;
  } else {
    nombreInput.classList.remove('is-invalid');
  }

  // Validar matrícula (8 caracteres alfanuméricos)
  const matriculaValida = /^[A-Za-z0-9]{8}$/.test(matricula);
  if (!matriculaValida || !matricula) {
    alert("El código de matrícula debe tener exactamente 8 caracteres alfanuméricos.");
    valido = false;
  }

  // Validar selección de actividad
  if (!actividad) {
    alert("Debe seleccionar una actividad.");
    valido = false;
  }

  // Validar fecha actual o futura
  const fechaSeleccionada = new Date(fecha);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  if (!fecha || fechaSeleccionada < hoy) {
    alert("La fecha debe ser actual o futura.");
    valido = false;
  }

  return valido;
}

// Renderizar tabla
function renderTabla() {
  tablaReservas.innerHTML = "";
  reservas.forEach((reserva, index) => {
    const fila = `
      <tr>
        <td>${reserva.nombre}</td>
        <td>${reserva.matricula}</td>
        <td>${reserva.actividad}</td>
        <td>${reserva.fecha}</td>
        <td>
          <button class="btn btn-sm btn-warning me-2" onclick="editarReserva(${index})">Editar</button>
          <button class="btn btn-sm btn-danger" onclick="mostrarModalEliminar(${index})">Eliminar</button>
        </td>
      </tr>
    `;
    tablaReservas.innerHTML += fila;
  });
}

// Guardar/Actualizar reserva
reservaForm.addEventListener('submit', function (event) {
  event.preventDefault();
  if (!validarFormulario()) return;

  const nuevaReserva = {
    nombre: document.getElementById('nombre').value.trim(),
    matricula: document.getElementById('matricula').value.trim(),
    actividad: document.getElementById('actividad').value,
    fecha: document.getElementById('fecha').value
  };

  if (editIndex !== null) {
    reservas[editIndex] = nuevaReserva;
    editIndex = null;
    guardarBtn.textContent = "Guardar Reserva";
    cancelarBtn.style.display = "none";
  } else {
    reservas.push(nuevaReserva);
  }

  reservaForm.reset();
  document.getElementById('nombre').classList.remove('is-invalid');
  renderTabla();

  // Mostrar toast de éxito
  const toastElement = document.getElementById('toastExito');
  const toast = new bootstrap.Toast(toastElement);
  toast.show();
});

// Cargar datos para editar
function editarReserva(index) {
  const reserva = reservas[index];
  document.getElementById('nombre').value = reserva.nombre;
  document.getElementById('matricula').value = reserva.matricula;
  document.getElementById('actividad').value = reserva.actividad;
  document.getElementById('fecha').value = reserva.fecha;

  editIndex = index;
  guardarBtn.textContent = "Actualizar Reserva";
  cancelarBtn.style.display = "inline-block";
}

// Mostrar modal para eliminar
function mostrarModalEliminar(index) {
  eliminarIndex = index;
  const modal = new bootstrap.Modal(document.getElementById('modalEliminar'));
  modal.show();
}

// Confirmar eliminación
document.getElementById('confirmarEliminarBtn').addEventListener('click', function () {
  if (eliminarIndex !== null) {
    reservas.splice(eliminarIndex, 1);
    renderTabla();
    eliminarIndex = null;

    const modal = bootstrap.Modal.getInstance(document.getElementById('modalEliminar'));
    modal.hide();
  }
});

// Cancelar edición
cancelarBtn.addEventListener('click', function () {
  reservaForm.reset();
  editIndex = null;
  guardarBtn.textContent = "Guardar Reserva";
  cancelarBtn.style.display = "none";
  document.getElementById('nombre').classList.remove('is-invalid');
});

// Botón limpiar (resetea formulario sin afectar edición)
limpiarBtn.addEventListener('click', function () {
  reservaForm.reset();
  document.getElementById('nombre').classList.remove('is-invalid');
});
