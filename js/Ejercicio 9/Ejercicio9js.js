function validarClave() {
    let clave = document.getElementById("clave").value;
    let nombre = document.getElementById("nombre").value;

    if (nombre === "" || clave === "") {
        alert("Por favor, complete todos los campos.");
        return;
    }

    if (clave.length < 6) {
        alert("La clave no puede tener menos de 6 caracteres.");
    } else if (clave.length > 12) {
        alert("La clave no puede tener más de 12 caracteres.");
    } else {
        alert("Registro exitoso. Bienvenido/a " + nombre);
    }
} 