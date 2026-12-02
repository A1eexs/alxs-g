const contenedorProductos = document.getElementById("lista-productos");
const modalProducto = document.getElementById("modal-producto");
const botonCerrar = document.getElementById("cerrar-modal");
// Guardar los productos obtenidos de MySQL
let productosDisponibles = [];
let generoSeleccionado = "Todos";

// Mostrar tarjetas temporales mientras carga el catálogo
function mostrarSkeletons() {
  contenedorProductos.replaceChildren();

  for (let i = 0; i < 4; i++) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-skeleton";
    tarjeta.setAttribute("aria-hidden", "true");

    tarjeta.innerHTML = `
            <div class="skeleton skeleton-imagen"></div>
            <div class="skeleton skeleton-categoria"></div>
            <div class="skeleton skeleton-nombre"></div>
            <div class="skeleton skeleton-precio"></div>
            <div class="skeleton skeleton-boton"></div>
        `;

    contenedorProductos.appendChild(tarjeta);
  }
}

// Filtrar el catálogo por género
function filtrarProductos(genero) {
  generoSeleccionado = genero;

  const tituloCatalogo = document.getElementById("titulo-catalogo");

  let productosFiltrados = productosDisponibles;

  if (genero !== "Todos") {
    productosFiltrados = productosDisponibles.filter((producto) => {
      return producto.genero === genero || producto.genero === "Unisex";
    });
  }

  tituloCatalogo.textContent =
    genero === "Todos" ? "Explora nuestros productos" : `Colección ${genero}`;

  mostrarProductos(productosFiltrados);
}

// Detectar las pestañas y colecciones seleccionadas
document.querySelectorAll("[data-genero]").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    filtrarProductos(enlace.dataset.genero);
  });
});

// Obtener los productos desde nuestra API REST
async function cargarProductos() {
  // Mostrar las tarjetas temporales
  mostrarSkeletons();
  contenedorProductos.setAttribute("aria-busy", "true");

  try {
    const respuesta = await fetch("/api/productos");

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    productosDisponibles = await respuesta.json();

    filtrarProductos(generoSeleccionado);
  } catch (error) {
    console.error("Error al cargar productos:", error);

    contenedorProductos.textContent = "No se pudieron cargar los productos.";
  } finally {
    contenedorProductos.setAttribute("aria-busy", "false");
  }
}

// Crear una tarjeta HTML por cada producto recibido
function mostrarProductos(productos) {
  contenedorProductos.replaceChildren();

  if (productos.length === 0) {
    contenedorProductos.textContent = "No hay productos disponibles.";
    return;
  }

  productos.forEach((producto) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-producto";

    const contenedorImagen = document.createElement("div");
    contenedorImagen.className = "imagen-producto";

    if (producto.imagen_url) {
      const imagen = document.createElement("img");
      imagen.src = producto.imagen_url;
      imagen.alt = producto.producto;
      imagen.loading = "lazy";

      contenedorImagen.appendChild(imagen);
    } else {
      contenedorImagen.textContent = "ALXS.G";
    }

    const categoria = document.createElement("p");
    categoria.className = "categoria-producto";
    categoria.textContent = producto.categoria;

    const nombre = document.createElement("h3");
    nombre.textContent = producto.producto;

    const precio = document.createElement("p");
    precio.className = "precio-producto";
    precio.textContent = `Q${Number(producto.precio).toFixed(2)}`;

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton-detalles";
    boton.textContent = "Ver detalles";

    boton.addEventListener("click", () => {
      abrirModal(producto);
    });

    tarjeta.append(contenedorImagen, categoria, nombre, precio, boton);

    contenedorProductos.appendChild(tarjeta);
  });
}

// Mostrar la información del producto seleccionado
function abrirModal(producto) {
  const contenedorImagen = document.getElementById("modal-imagen");

  // Limpiar la fotografía del producto anterior
  contenedorImagen.replaceChildren();

  if (producto.imagen_url) {
    const imagen = document.createElement("img");

    imagen.src = producto.imagen_url;
    imagen.alt = producto.producto;

    contenedorImagen.appendChild(imagen);
  } else {
    contenedorImagen.textContent = "ALXS.G";
  }

  document.getElementById("modal-categoria").textContent =
    `${producto.categoria} · ${producto.genero}`;

  document.getElementById("modal-nombre").textContent = producto.producto;

  document.getElementById("modal-descripcion").textContent =
    producto.descripcion || "Sin descripción disponible.";

  document.getElementById("modal-precio").textContent =
    `Q${Number(producto.precio).toFixed(2)}`;

  modalProducto.showModal();
}

// Cerrar la ventana emergente
botonCerrar.addEventListener("click", () => {
  modalProducto.close();
});

// Cargar el catálogo al abrir la página
cargarProductos();
