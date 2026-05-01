const estado = document.getElementById("estado");
const contenedor = document.getElementById("contenedor");
const busquedaInput = document.getElementById("busqueda");

// Función para renderizar tarjetas
function mostrarPersonajes(lista) {
  contenedor.innerHTML = lista.map(p => `
    <div class="tarjeta">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Estado: ${p.status}</p>
      <p>Especie: ${p.species}</p>
      <p>Origen: ${p.origin.name}</p>
    </div>
  `).join("");
}

// Función para buscar personajes en la API
async function buscarPersonajes(nombre) {
  estado.textContent = "Buscando...";

  try {
    const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${nombre}`);

    if (!response.ok) {
      if (response.status === 404) {
        estado.textContent = "No se encontraron resultados";
        contenedor.innerHTML = "";
        return;
      }
      throw new Error("Error en la respuesta: " + response.status);
    }

    const data = await response.json();

    if (data.results.length === 0) {
      estado.textContent = "No se encontraron resultados";
      contenedor.innerHTML = "";
      return;
    }

    mostrarPersonajes(data.results);
    estado.textContent = "";
  } catch (error) {
    estado.textContent = "❌ Ocurrió un error: " + error.message;
    console.error(error);
  }
}

// Evento de búsqueda dinámica
busquedaInput.addEventListener("input", () => {
  const texto = busquedaInput.value.trim();

  if (texto.length < 3) {
    estado.textContent = "Escribe al menos 3 caracteres para buscar";
    contenedor.innerHTML = "";
    return;
  }

  buscarPersonajes(texto);
});
