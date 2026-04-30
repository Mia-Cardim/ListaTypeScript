// 4. Calculadora de Média do ENEM
// Um professor de cursinho pré-ENEM precisa de uma ferramenta para calcular a média de seus
// alunos em diferentes disciplinas. Ele quer que a média seja arredondada para duas casas decimais.
// Crie uma função chamada calcular_media(notas) que receba um array de notas como argumento.
// A função deve:
// ● Calcular a média das notas.
// ● Arredondar a média para duas casas decimais.
// ● Retornar o valor da média.

function calcularMedia(notas: number[]): number {
  let soma: number = 0;

  for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
  }

  let media: number = soma / notas.length;

  return Number(media.toFixed(2));
}

export function exercicio4444(): void {
  let notas: number[] = [];

  let quantidade: number = Number(prompt("Quantas notas deseja inserir?"));

  for (let i = 0; i < quantidade; i++) {
    let nota: number = Number(prompt(`Digite a nota ${i + 1}:`));
    notas.push(nota);
  }

  let mediaFinal: number = calcularMedia(notas);

  alert(`A média do aluno é: ${mediaFinal}`);
}