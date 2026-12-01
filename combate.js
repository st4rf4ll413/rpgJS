const nomeHeroi = "Anya Lâmina da Noite";
const classeHeroi = "Ladino";
let nivelAtualHeroi = 14;
let vidaMaximaHeroi = 120;
let vidaAtualHeroi = 85;
let possuiAmuletoMagico = true;
let possuiChaveMasmorra = true;

function calcularDanoRecebido(poderAtaqueMonstro, defesaHeroi = 10) {
    let danoEfetivo = poderAtaqueMonstro - defesaHeroi;
    if (defesaHeroi > poderAtaqueMonstro) {
        danoEfetivo = null
    }
    return danoEfetivo
}
let danoSofrido = calcularDanoRecebido(45);
console.log(`O dano sofrido do ataque foi ${danoSofrido}!`)

vidaAtualHeroi = vidaAtualHeroi - danoSofrido;

function classificarEstadoVital(vidaAtualHeroi, vidaMaximaHeroi) {
    if (vidaAtualHeroi >= (vidaMaximaHeroi * 0.7)) {
        return `EM FORMA TOTAL 🛡️`;
    } 
    if ((vidaMaximaHeroi * 0.25) >=  vidaAtualHeroi) {
        return `ESTADO CRÍTICO ⚠️` 
    }
    else if ((vidaMaximaHeroi * 0.7) >=  vidaAtualHeroi) {
        return `FERIDO 🩸`
    }
    else {
        return `DERROTADO 💀`;
    }
}
let statusHeroi = classificarEstadoVital(vidaAtualHeroi)
console.log(`Estado Atual: ${statusHeroi} (${vidaAtualHeroi

})`);



