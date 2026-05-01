const formTarea = document.getElementById("formTarea");
const inputTarea = document.getElementById("inputTarea");
const listaTareas = document.getElementById("listaTareas");
const contador = document.getElementById("contador");

function actualizarContador() {
  const pendientes = listaTareas.querySelectorAll("li:not(.completada)").length;
  contador.textContent = pendientes;
}

formTarea.addEventListener("submit", function(e) {
  e.preventDefault(); // Evita recargar la página

  const texto = inputTarea.value.trim();
  if (texto === "") return; // No permitir tareas vacías

  // Crear elementos
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = texto;

  // Evento para marcar completada
  span.addEventListener("click", () => {
    span.classList.toggle("completada");
    actualizarContador();
  });

  // Botón eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.classList.add("btn-eliminar");
  btnEliminar.addEventListener("click", () => {
    li.remove();
    actualizarContador();
  });

  li.appendChild(span);
  li.appendChild(btnEliminar);
  listaTareas.appendChild(li);

  inputTarea.value = ""; // Limpiar input
  actualizarContador();
});
