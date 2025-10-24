import Calcular from "./functions/Calcular.js";

document.addEventListener("DOMContentLoaded", () => {
    const display = document.querySelector(".display");
    display.textContent = "0";
    
    let Valores = [];
    let Sinais = [];
    let numeroAtual = "";

    document.querySelectorAll(".botao").forEach(botao => {
        botao.addEventListener("click", () => {
            const valor = botao.textContent;

            if (valor === "C") {
                display.textContent = "0";
                Valores = [];
                Sinais = [];
                numeroAtual = "";
            }
            else if (["1","2","3","4","5","6","7","8","9","0"].includes(valor)) {
                numeroAtual += valor;
                display.textContent = numeroAtual;}
                
            else if (["+", "-", "*", "/"].includes(valor)) {
                if (numeroAtual !== "") {
                    Valores.push(parseFloat(numeroAtual));
                    numeroAtual = "";
                }
                Sinais.push(valor);
                display.textContent += " " + valor + " ";
            }  
            else if (valor === "=") {
                if (numeroAtual !== "") {
                    Valores.push(parseFloat(numeroAtual));
                }
                const resultado = Calcular(Valores, Sinais);
                display.textContent = resultado;
                Valores = [resultado];
                Sinais = [];
                numeroAtual = "";
            }
        });
    });
});
