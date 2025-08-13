// Función para mostrar perfumes según filtros seleccionados
function mostrarPerfumes() {
  const categoriaSeleccionada = document.getElementById("categoria").value;
  const cliente = document.getElementById("cliente").value;
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const categoria = card.getAttribute("data-categoria");
    const precio = parseFloat(card.getAttribute("data-precio"));
    const stock = parseInt(card.getAttribute("data-stock"));

    // Mostrar u ocultar según categoría
    if (categoriaSeleccionada === "todos" || categoria === categoriaSeleccionada) {
      card.style.display = "block";

      // Aplicar descuento si es cliente premium
      let precioFinal = precio;
      if (cliente === "premium") {
        precioFinal = precio * 0.9; // 10% descuento
      }

      // Mostrar el precio actualizado
      card.querySelector(".precio").textContent = `Precio: $${precioFinal.toFixed(2)}`;

      // Mostrar mensaje de stock
      actualizarStockInfo(card, stock);

    } else {
      card.style.display = "none";
    }
  });
}

// Función para actualizar el mensaje y estilo de stock en una card
function actualizarStockInfo(card, stock) {
  const stockInfo = card.querySelector(".stock-info");

  if (stock === 0) {
    stockInfo.textContent = "AGOTADO";
    stockInfo.classList.add("stock-bajo");
    stockInfo.style.color = "red";
  } else if (stock <= 3) {
    stockInfo.textContent = "¡Pocas unidades!";
    stockInfo.classList.add("stock-bajo");
    stockInfo.style.color = "orange";
  } else {
    stockInfo.textContent = ""; // Stock suficiente
    stockInfo.classList.remove("stock-bajo");
    stockInfo.style.color = "green";
  }
}

// Función para cambiar el stock cuando se presionan los botones + o -
function cambiarStock(boton, cambio) {
  // Encontrar la tarjeta (card) que contiene el botón
  const card = boton.closest(".card");

  // Obtener el stock actual y convertir a número
  let stock = parseInt(card.getAttribute("data-stock"));

  // Cambiar el stock con el valor de 'cambio' (+1 o -1)
  stock += cambio;

  // Evitar que el stock sea negativo
  if (stock < 0) stock = 0;

  // Guardar el nuevo stock en el atributo data-stock
  card.setAttribute("data-stock", stock);

  // Volver a mostrar perfumes con filtros actuales para actualizar el mensaje y precio
  mostrarPerfumes();
}

// Inicializar para mostrar los perfumes cuando se carga la página
window.onload = mostrarPerfumes;
