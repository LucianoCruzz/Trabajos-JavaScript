function corregirExamen() {
    let correctas = {
        p1: "Argentina",
        p2: "Buenos",
        p3: "Dolar",
        p4: "Rusia"
    };

    let aciertos = 0;
    let errores = 0;

    for (let i = 1; i <= 4; i++) {
        let seleccion = document.getElementById("p" + i).value;
        if (seleccion === "") continue; // si no responde, no cuenta
        if (seleccion === correctas["p" + i]) {
            aciertos++;
        } else {
            errores++;
        }
    }

    document.getElementById("resultado").value =
        "Correctas: " + aciertos + " | Incorrectas: " + errores;
}