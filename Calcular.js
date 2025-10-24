export function Calcular(Valores, Sinais) {

let Saida = Valores[0];

for (let i = 0; i < Sinais.length; i++) {
    switch (Sinais[i]) {
        case "+":
            Saida += Valores[i + 1];
            break;
        case "-":
            Saida -= Valores[i + 1];
            break;
        case "*":
            Saida *= Valores[i + 1];
            break;
        case "/":
            Saida /= Valores[i + 1];
            break;
}
return Saida;
}
}
