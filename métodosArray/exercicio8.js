const clientes = [
  { nome: "Lucas", email: "lucas@test.com", ativo: true },
  { nome: "Julia", email: "julia@test.com", ativo: false },
  { nome: "Marcos", email: "marcos@test.com", ativo: true }
];

// Seu código aqui
const emailsAtivos = clientes.map((cliente) => {
    return cliente.ativo ? cliente.email : null;
}).filter((email) => email !== null);

console.log(emailsAtivos);
