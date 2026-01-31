/***************************************************
 * VARIABLES GLOBALES Y CONFIGURACIÓN
 ***************************************************/
const form = document.getElementById("productForm");
const productList = document.getElementById("productList");
const message = document.getElementById("message");
const syncBtn = document.getElementById("syncBtn");

const API_URL = "http://localhost:4000/productos";

// Arreglo global
let products = [];

/***************************************************
 * TASK 2 - CAPTURA E INTERACCIÓN CON EL USUARIO
 ***************************************************/
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const price = document.getElementById("price").value.trim();

    // Validaciones
    if (name === "" || price === "" || price <= 0) {
        showMessage("Datos inválidos", "error");
        return;
    }

    const product = {
        id: Date.now(),
        name,
        price
    };

    products.push(product);
    saveToLocalStorage();
    renderProducts();
    showMessage("Producto agregado correctamente", "success");

    form.reset();
});

/***************************************************
 * TASK 3 - MANIPULACIÓN DINÁMICA DEL DOM
 ***************************************************/
function renderProducts() {
    productList.innerHTML = "";

    products.forEach(product => {
        const li = document.createElement("li");
        li.textContent = `${product.name} - $${product.price}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Eliminar";

        deleteBtn.addEventListener("click", () => {
            deleteProduct(product.id);
        });

        li.appendChild(deleteBtn);
        productList.appendChild(li);
    });
}

function deleteProduct(id) {
    products = products.filter(product => product.id !== id);
    saveToLocalStorage();
    renderProducts();
    showMessage("Producto eliminado", "success");
}

/***************************************************
 * TASK 4 - PERSISTENCIA CON LOCAL STORAGE
 ***************************************************/
function saveToLocalStorage() {
    localStorage.setItem("products", JSON.stringify(products));
}

function loadFromLocalStorage() {
    const data = localStorage.getItem("products");
    if (data) {
        products = JSON.parse(data);
        renderProducts();
    }
}

// Cargar datos al iniciar
loadFromLocalStorage();

/***************************************************
 * TASK 5 - INTEGRACIÓN CON FETCH API
 ***************************************************/
syncBtn.addEventListener("click", async () => {
    await fetchProducts();
});

async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        console.log("GET:", data);
        showMessage("Productos obtenidos de la API", "success");
    } catch (error) {
        console.error(error);
        showMessage("Error al obtener datos", "error");
    }
}

async function addProductAPI(product) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        });
        console.log("POST:", await response.json());
    } catch (error) {
        console.error(error);
    }
}

async function updateProductAPI(id, updatedProduct) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedProduct)
        });
        console.log("PUT:", await response.json());
    } catch (error) {
        console.error(error);
    }
}

async function deleteProductAPI(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        console.log("DELETE: Producto eliminado");
    } catch (error) {
        console.error(error);
    }
}

/***************************************************
 * TASK 6 - MENSAJES Y VALIDACIONES FINALES
 ***************************************************/
function showMessage(text, type) {
    message.textContent = text;
    message.style.color = type === "success" ? "green" : "red";
}
