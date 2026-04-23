class Parquimetro {
    constructor(tela) {
        this.troco = 0;
        this.tela = new Tela;
    }

    trintaMinutos(valor) {
        this.troco = 1 - valor
        tela.mostrarTroco(this.troco);
    }

    sessentaMinutos(valor) {
        this.troco = 1.75 - valor
        tela.mostrarTroco(this.troco);
    }

    centoEVinteMinutos(valor) {
        this.troco = 3 - valor
        tela.mostrarTroco(this.troco);
    }

    enviarTroco(valor) {
        if(isNaN(valor)) return;
        if(valor >= 3) {
            this.centoEVinteMinutos(valor)
            this.tela.mostrarTempo("Tempo: 2 horas")
        } else if (valor >= 1.75) {
            this.sessentaMinutos(valor) 
            this.tela.mostrarTempo("Tempo: 1 hora")
        } else if (valor >= 1) {
            this.trintaMinutos(valor)
            this.tela.mostrarTempo("Tempo: 30 minutos")
        } else {
            this.tela.mostrarTroco(valor)
            this.tela.mostrarTempo("Valor insuficiente", valor)
        }
    }
}

class Tela {
    constructor(parquimetro) {
        this.valor = 0;
        this.parquimetro = parquimetro;
    }

    valorAdquirido() {
        this.valor = parseFloat(document.getElementById("valor").value);
        this.parquimetro.enviarTroco(this.valor);
        document.getElementById("valor").value = '';
    }

    teclaEnter() {
        document.addEventListener("keydown", function (e) {
            if(e.key === 'Enter') {
                e.preventDefault();
                this.valorAdquirido();
            }
        }.bind(this));
    }

    mostrarTroco(troco) {
        if(troco < 0) { troco = troco * -1}
        const trocoVisto = document.querySelector(".t");
        if(this.valor < 1) {
            trocoVisto.classList.add("trocoNegativo")
            trocoVisto.innerHTML = "Valor Insuficiente"
        } else {
            trocoVisto.classList.remove("trocoNegativo")
            trocoVisto.classList.add("troco");
            trocoVisto.innerHTML = `TROCO: R$${troco.toFixed(2)}`
        }
    }

    mostrarTempo(tempo, valor) {
        const tempoVisto = document.querySelector(".te");
        if(valor < 1) {
            tempoVisto.classList.add("trocoNegativo")
            tempoVisto.innerHTML = 'Insuficiente'
        } else {
            tempoVisto.classList.remove("trocoNegativo")
            tempoVisto.classList.add("tempo");
            tempoVisto.innerHTML = `${tempo}`
        }
    }
}

const parquimetro = new Parquimetro;
const tela = new Tela(parquimetro);
tela.teclaEnter();
