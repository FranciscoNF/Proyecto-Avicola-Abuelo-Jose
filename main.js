//Boton para mostrar/ocultar lista


// Selecciona el botón y la lista por su ID
const toggleButton = document.querySelector("#toggleButton");
const productList = document.querySelector("#productList");

// Añade la clase 'hidden' a la lista al cargar la página
productList.classList.add("hidden");

// Establece la flecha hacia abajo como texto inicial del botón
toggleButton.textContent = "▼";

// Añade un "oyente de eventos" al botón
toggleButton.addEventListener("click", () => {
    // Alterna la clase 'hidden' en la lista
    productList.classList.toggle("hidden");

    // Cambia el texto del botón (la flecha)
    if (productList.classList.contains("hidden")) {
        toggleButton.textContent = "▼"; // Flecha hacia abajo para mostrar
    } else {
        toggleButton.textContent = "▲"; // Flecha hacia arriba para ocultar
    }
});