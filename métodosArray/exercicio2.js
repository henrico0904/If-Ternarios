const numeros = [12, 5, 8, 130, 44, 3, 9];

const numerosPares = numeros.filter((numero) => {
    return numero % 2 === 0;
});
const numerosImpares = numeros.filter((numero) => {
    return numero % 2 !== 0;
})

console.log(numerosPares);
console.log(numerosImpares);
