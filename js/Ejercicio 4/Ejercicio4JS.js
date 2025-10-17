function concatenar() {
    let nombre1 = document.getElementById("nombre").value;
    let apellido1 = document.getElementById("apellido").value;
    let completo = nombre1 + " " + apellido1;
    document.getElementById("nombreCompleto").value = completo;
}
