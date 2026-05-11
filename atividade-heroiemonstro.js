let nomeHeroi = "jucreudo";
let vidaHeroi = 100;
let ataqueHeroi = 20;
let nomeMonstro = "saraiva";
let vidaMonstro = 80;
let ataqueMonstro = 15;

function realizarAtaqueHeroi(atacante, alvoNome, alvoVida, dano) {
    let novaVida = alvoVida - dano;
    console.log(`${atacante} atacou ${alvoNome} e causou ${dano} de dano!`);
    console.log(`A vida de ${alvoNome} agora é: ${novaVida}`);
    return vidaMonstro = novaVida;
}

function realizarAtaqueMonstro(atacante, alvoNome, alvoVida, dano) {
    let novaVida = alvoVida - dano;
    console.log(`${atacante} atacou ${alvoNome} e causou ${dano} de dano!`);
    console.log(`A vida de ${alvoNome} agora é: ${novaVida}`);
    return vidaHeroi = novaVida;
}

console.log("--- O COMBATE ATÉ A MORTE COMEÇOU! ---");

// Enquanto os DOIS estiverem vivos, a luta continua
while (vidaHeroi > 0 && vidaMonstro > 0 ) {
    // Turno do heroi
    realizarAtaqueHeroi(nomeHeroi, nomeMonstro,vidaMonstro,ataqueHeroi);
    if (vidaMonstro === 0 ) {
        console.log(`🏆 VITÓRIA! ${nomeMonstro} caiu em combate.`);
        break; 
    }
    // Turno monstro 
    realizarAtaqueMonstro(nomeMonstro, nomeHeroi,vidaHeroi,ataqueMonstro);

    // verificar se o heroi morreu apos o ataque do monstro 

    if (vidaHeroi === 0 ){
        console.log(`💀 DERROTA! ${nomeHeroi} foi derrotado por ${nomeMonstro} veneu...`);   
    }
}
  
console.log("--- FIM DE JOGO ---");