// 1. Array de productos con rutas de imágenes
const productos = [
    { id: 1, nombre: "Mouse Gamer", precio: 55000, img: "img/mouse_gamer.jpg" },
    { id: 2, nombre: "Teclado Mecánico", precio: 180000, img: "img/teclado_mecanico.jpg" },
    { id: 3, nombre: "Monitor 24'", precio: 850000, img: "img/monitor_24.jpg" },
    { id: 4, nombre: "Auriculares", precio: 120000, img: "img/auriculares.jpg" }
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

document.addEventListener("DOMContentLoaded", () => {
    mostrarDisponibles(productos);
    renderizarCarrito();
});

function mostrarDisponibles(lista) {
    const div = document.getElementById("lista-disponibles");
    div.innerHTML = "";
    
    lista.forEach(p => {
        div.innerHTML += `
            <div class="producto-card">
                <img src="${p.img}" alt="${p.nombre}" class="img-producto">
                <h4>${p.nombre}</h4>
                <p class="precio-tag">${p.precio.toLocaleString()} Gs.</p>
                <button class="btn-add" onclick="agregarAlCarrito(${p.id})">Agregar al Carrito</button>
            </div>
        `;
    });
}

function agregarAlCarrito(id) {
    const prod = productos.find(p => p.id === id);
    carrito.push(prod);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderizarCarrito();
}

function filtrarProductos() {
    const texto = document.getElementById("filtro-nombre").value.toLowerCase();
    const filtrados = productos.filter(p => p.nombre.toLowerCase().includes(texto));
    mostrarDisponibles(filtrados);
}

function renderizarCarrito() {
    const cuerpo = document.getElementById("cuerpo-carrito");
    cuerpo.innerHTML = "";
    let total = 0;

    carrito.forEach((p, index) => {
        total += p.precio;
        cuerpo.innerHTML += `
            <tr>
                <td>
                    <img src="${p.img}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px; margin-right: 10px;">
                    ${p.nombre}
                </td>
                <td>${p.precio.toLocaleString()} Gs.</td>
                <td class="no-print">
                    <button class="btn-eliminar" onclick="eliminarDelCarrito(${index})">Eliminar</button>
                </td>
            </tr>
        `;
    });
    document.getElementById("total-acumulado").innerText = total.toLocaleString();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderizarCarrito();
}