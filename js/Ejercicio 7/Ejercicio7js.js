function calcularPresupuesto() {
    let procesador = parseInt(document.getElementById("procesador").value) || 0;
    let monitor = parseInt(document.getElementById("monitor").value) || 0;
    let disco = parseInt(document.getElementById("disco").value) || 0;
    let total = procesador + monitor + disco;
    document.getElementById("total").value = "$" + total;
}
