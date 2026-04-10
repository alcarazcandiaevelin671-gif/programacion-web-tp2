let eventos = JSON.parse(localStorage.getItem("eventos")) || [];

function guardarEvento() {
    const titulo = document.getElementById("titulo").value;
    const fecha = document.getElementById("fecha-ev").value;
    const desc = document.getElementById("desc").value;
    const editIndex = document.getElementById("edit-index").value;

    if (!titulo || !fecha) return alert("Título y Fecha son obligatorios");

    const nuevoEvento = { titulo, fecha, desc };

    if (editIndex === "") {
        eventos.push(nuevoEvento); // Crear [cite: 178]
    } else {
        eventos[editIndex] = nuevoEvento; // Editar [cite: 183]
        document.getElementById("edit-index").value = "";
    }

    localStorage.setItem("eventos", JSON.stringify(eventos)); // Guardar [cite: 186]
    limpiarFormulario();
    renderizarEventos();
}

function renderizarEventos() {
    const cuerpo = document.getElementById("cuerpo-agenda");
    const desde = document.getElementById("desde").value;
    const hasta = document.getElementById("hasta").value;
    cuerpo.innerHTML = "";

    let listaFiltrada = eventos;

    // Filtro por fecha [cite: 187]
    if (desde && hasta) {
        listaFiltrada = eventos.filter(ev => ev.fecha >= desde && ev.fecha <= hasta);
    }

    listaFiltrada.sort((a, b) => new Date(a.fecha) - new Date(b.fecha)).forEach((ev, i) => {
        cuerpo.innerHTML += `
            <tr>
                <td>${ev.fecha}</td>
                <td><strong>${ev.titulo}</strong></td>
                <td>${ev.desc}</td>
                <td class="no-print">
                    <button onclick="prepararEdicion(${i})" style="background:#3498db">✎</button>
                    <button onclick="eliminarEvento(${i})" style="background:#e74c3c">X</button>
                </td>
            </tr>`;
    });
}

function eliminarEvento(index) {
    if (confirm("¿Eliminar evento?")) {
        eventos.splice(index, 1); // Eliminar [cite: 181]
        localStorage.setItem("eventos", JSON.stringify(eventos));
        renderizarEventos();
    }
}

function prepararEdicion(index) {
    const ev = eventos[index];
    document.getElementById("titulo").value = ev.titulo;
    document.getElementById("fecha-ev").value = ev.fecha;
    document.getElementById("desc").value = ev.desc;
    document.getElementById("edit-index").value = index;
}

function limpiarFormulario() {
    document.getElementById("titulo").value = "";
    document.getElementById("fecha-ev").value = "";
    document.getElementById("desc").value = "";
}

document.addEventListener("DOMContentLoaded", renderizarEventos);