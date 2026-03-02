const alunos = [
  { nome: "Ana", nota: 8.5 },
  { nome: "Beto", nota: 5.0 },
  { nome: "Caio", nota: 7.0 }
];

// Seu código aqui
const alunosComStatus = alunos.map((aluno) =>{
    const status = aluno.nota >= 7 ? "Aprovado" : "Reprovado";
    return { ...aluno, status: status };
})
console.log(alunosComStatus);
