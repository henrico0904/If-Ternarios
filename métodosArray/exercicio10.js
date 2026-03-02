const desenvolvedores = [
  { nome: "Carlos", nivel: "Junior" },
  { nome: "Fernanda", nivel: "Senior" },
  { nome: "Ricardo", nivel: "Pleno" },
  { nome: "Elisa", nivel: "Junior" },
  { nome: "Gustavo", nivel: "Pleno" }
];

// Seu código aqui. Retorno esperado: { Junior: 2, Senior: 1, Pleno: 2 }
const contagemNiveis = desenvolvedores.reduce((contagem, dev) => {
    if (contagem[dev.nivel]) {
        contagem[dev.nivel]++;
    } else {
        contagem[dev.nivel] = 1;
    }
    return contagem;
}, {});
console.log(contagemNiveis);