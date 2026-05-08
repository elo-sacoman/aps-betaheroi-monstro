let nomeHeroi = "jucreudo";
let vidaHeroi = 100;
let ataqueHeroi = 20;
let nomeMonstro = "saraiva";
let vidaMonstro = 80;
let ataqueMonstro = 15;
function realizarAtaque(atacante, alvonome, alvovida, dano) {
    let novaVida = alvoVida - dano;
    console.log(`${atacante} atacou ${alvoNome} e causou ${dano} de dano!`);
    console.log(`A vida de ${alvoNome} agora é: ${novaVida}`);
    return novaVida;
}

vidaMonstro = realizarAtaque(nomeHeroi, nomeMonstro, vidaMonstro, ataqueHeroi);