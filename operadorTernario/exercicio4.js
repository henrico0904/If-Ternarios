const valor = 120;

const desconto =
  valor >= 100 ? `Você irá pagar ${valor * 0.9}` : `Sem desconto ${valor}`;
  
console.log(desconto);
