// 5. Crie uma função que recebe dois números: início e fim. Depois use um laço para percorrer
// esse intervalo e imprimir apenas os números que são múltiplos de 3.

function mostrarMultiplosDe3(inicio: number, fim: number): void {
  let resultado: string = "";

  for (let i = inicio; i <= fim; i++) {
    if (i % 3 == 0) {
      resultado += i + "\n";
    }
  }

  alert(resultado);
}

export function exercicio555(): void {
  let inicio: number = Number(prompt("Digite o número inicial:"));
  let fim: number = Number(prompt("Digite o número final:"));

  mostrarMultiplosDe3(inicio, fim);
}