function generarCertificado() {
    const nombre = document.getElementById("nombre-alumno").value;
    const curso = document.getElementById("curso").value;
    const fecha = document.getElementById("fecha-entrega").value;

    // Validación
    if (nombre.trim() === "" || curso.trim() === "" || fecha === "") {
        alert("Por favor, complete todos los campos para generar el certificado.");
        return;
    }

    // Actualizar el DOM dinámicamente
    document.getElementById("display-nombre").innerText = nombre.toUpperCase();
    document.getElementById("display-curso").innerText = `"${curso}"`;
    
    // Formatear fecha
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    const fechaFormateada = new Date(fecha).toLocaleDateString('es-ES', opciones);
    document.getElementById("display-fecha").innerText = fechaFormateada;
}