let person = {
    nome: 'Mario',
    cognome: 'Moccia',
    eta: 35,
    presentarsi: function () {
        console.log(`Ciao, mi chiamo ${this.nome} ${this.cognome} e ho ${this.eta} anni`);
    }
}

person.presentarsi();