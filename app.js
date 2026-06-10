const secreto = Math.floor(Math.random() * 10) + 1;

let usados = [];
let intentos = 0;
let terminado = false;

function yaUsado(n, lista) {
    return lista.includes(n);
}

function mostrarHistorial() {
    document.getElementById("historial").innerHTML = `Intentos: ${usados.join(", ")}`;
}

alert("Adivina el número del 1 al 10. Tienes 3 oportunidades.");

while (intentos < 3 && terminado === false) {
    const n = parseInt(prompt("Número (1-10):"), 10);

    if (Number.isNaN(n) || n < 1 || n > 10) {
        alert("Fuera de rango");
    }

    else if (yaUsado(n, usados)) {
        alert("Número repetido. Intenta con otro.");
    }

    else {
        usados.push(n);
        intentos++;
        mostrarHistorial();

        if (n === secreto) {
            alert("¡Adivinaste!");
            terminado = true;
        }

        else if (intentos === 3) {
            alert("Sin aciertos. El número era: " + secreto);
        }

        else {
            alert("No acertaste. Te quedan " + (3 - intentos) + " intento(s).");
        }
    }
}