// Array de productos
const productos = [
  { id: 1, nombre: "Celular", precio: 500, categoria: "electronica", enStock: true },
  { id: 2, nombre: "Notebook", precio: 900, categoria: "electronica", enStock: false },
  { id: 3, nombre: "Remera", precio: 30, categoria: "ropa", enStock: true },
  { id: 4, nombre: "Pantalón", precio: 60, categoria: "ropa", enStock: true },
  { id: 5, nombre: "Zapatillas", precio: 120, categoria: "ropa", enStock: false },
  { id: 6, nombre: "Lámpara", precio: 80, categoria: "hogar", enStock: true },
  { id: 7, nombre: "Mesa", precio: 300, categoria: "hogar", enStock: true },
  { id: 8, nombre: "Silla", precio: 150, categoria: "hogar", enStock: false }
];

// Referencias a elementos del DOM
const categoriaSelect = document.getElementById("categoriaSelect");
const precioRange = document.getElementById("precioRange");
const precioValor = document.getElementById("precioValor");
const stockCheckbox = document.getElementById("stockCheckbox");
const busquedaInput = document.getElementById("busquedaInput");
const productosContainer = document.getElementById("productosContainer");

// Función para mostrar productos
function mostrarProductos(lista) {
  productosContainer.innerHTML = lista.map(p => `
    <div class="producto">
      <h3>${p.nombre}</h3>
      <p>Precio: $${p.precio}</p>
      <p>Categoría: ${p.categoria}</p>
      <p>${p.enStock ? "Disponible" : "Agotado"}</p>
    </div>
  `).join("");
}

// Función de filtrado combinado
function filtrarProductos() {
  let categoria = categoriaSelect.value;
  let precioMax = parseInt(precioRange.value);
  let soloStock = stockCheckbox.checked;
  let busqueda = busquedaInput.value.toLowerCase();

  let filtrados = productos.filter(p => {
    let coincideCategoria = (categoria === "todos" || p.categoria === categoria);
    let coincidePrecio = p.precio <= precioMax;
    let coincideStock = (!soloStock || p.enStock);
    let coincideBusqueda = p.nombre.toLowerCase().includes(busqueda);

    return coincideCategoria && coincidePrecio && coincideStock && coincideBusqueda;
  });

  mostrarProductos(filtrados);
}

// Eventos
categoriaSelect.addEventListener("change", filtrarProductos);
precioRange.addEventListener("input", () => {
  precioValor.textContent = precioRange.value;
  filtrarProductos();
});
stockCheckbox.addEventListener("change", filtrarProductos);
busquedaInput.addEventListener("input", filtrarProductos);

// Inicializar
mostrarProductos(productos);
