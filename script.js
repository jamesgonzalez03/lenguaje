const pantalla = document.getElementById("pantalla");
const botones = document.querySelectorAll("button");
const btnLimpiar = document.querySelector(".limpiar");
const btnIgual = document.querySelector(".igual");

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const valor = boton.dataset.valor;

        if (valor) {
            pantalla.value += valor;
        }
    });
});

btnLimpiar.addEventListener("click", () => {
    pantalla.value = "";
});

btnIgual.addEventListener("click", () => {
    try {
        let expresion = pantalla.value;

        if (expresion.includes('%')) {
            let partes = expresion.split('%');
            let numero = parseFloat(partes[0]);
            pantalla.value = numero / 100;
        } else {
            pantalla.value = eval(expresion);
        }
    } catch {
        pantalla.value = "Error";
    }
});

