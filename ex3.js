const produtos = [
    { id: 1, nome: 'Caneta', preco: 2.5 },
    { id: 2, nome: 'Caderno', preco: 25 },
    { id: 3, nome: 'Lápis', preco: 1.2 }
];

const precoAte5 = produtos.filter(p => p.preco <= 5)
const nomeDeProd5 = precoAte5.map(p => p.nome)
console.log(nomeDeProd5);
