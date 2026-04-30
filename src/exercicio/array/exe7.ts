// 7. Lista de Presença
// 1. Crie um array chamado presenca que aceite apenas strings.
// 2. Adicione 5 nomes de alunos.
// 3. Tente adicionar um número e observe o erro do compilador.
// 4. Use um loop para imprimir cada nome em letras maiúsculas.

export function exercicio7777(): void {

  // 1. Array tipado (apenas strings)
  let presenca: string[] = [];

  // 2. Adicionar 5 nomes de alunos
  for (let i = 0; i < 5; i++) {
    let nome: string = prompt(`Digite o nome do aluno ${i + 1}:`) || "";
    presenca.push(nome);
  }

  // 3. (Comentado) Tentativa inválida de adicionar número
  // presenca.push(10); // ERRO: Argument of type 'number' is not assignable to parameter of type 'string'

  // 4. Imprimir nomes em letras maiúsculas
  let resultado: string = "Lista de presença:\n";

  for (let i = 0; i < presenca.length; i++) {
    resultado += `${i + 1} - ${presenca[i].toUpperCase()}\n`;
  }

  alert(resultado);
}