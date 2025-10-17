function validarEdad() {
    let nombre = document.getElementById("nombre").value;
    let edad = parseInt(document.getElementById("edad").value);
    
    if (nombre === "" || isNaN(edad)) {
        alert("Por favor, complete todos los campos.");
        return;
    }

    if (edad < 18) {
        alert(nombre + ", eres menor de edad");
    } else if (edad >= 18 && edad < 60) {
        alert(nombre + ", eres mayor de edad");
    } else {
        alert(nombre + ", eres adulto mayor");
    }
}