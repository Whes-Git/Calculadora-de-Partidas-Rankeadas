let vitoria = 44;
let derrota = 17;

function calculoRanking(vitoria, derrota){
    return vitoria - derrota;
}


function ranking(saldo){
    if (saldo  <= 10){
        return "Ferro";
    }else if (saldo <= 20){
        return "Bronze";
    }else if (saldo <= 50){
        return "Prata";
    }else if (saldo <= 80){
        return "Ouro";
    }else if (saldo <= 90){
        return "Diamante";
    }else if (saldo <= 100){
        return "Lendario";
    }else{
        return "Imortal";
    }
}
let saldoHeroi = calculoRanking(vitoria, derrota);
let rankingHeroi = ranking(saldoHeroi);
console.log("O Herói tem de saldo de " + saldoHeroi + " está no nível de " + rankingHeroi);