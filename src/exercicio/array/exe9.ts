// 9. Implemente uma função chamada gerarIntervaloFiltrado que receba dois parâmetros numéricos:
// inicio e fim. A função deve seguir os seguintes requisitos:
//  Antes de iniciar o laço, verifique se o valor de inicio é menor ou igual ao valor de fim. Caso não
// seja, exiba uma mensagem de erro ou inverta os valores para garantir que o intervalo seja válido.
//  Utilize uma estrutura de repetição (for ou while) para percorrer todos os números inteiros
// contidos nesse intervalo (inclusive o início e o fim).
//  Durante a iteração, armazene todos os números do intervalo em um array.
//  Após preencher o array, utilize um novo laço de repetição (ou um método de array) para percorrer
// a lista criada.
//  Imprima no console apenas os números que são múltiplos e divisores da sua idade.
//  Ao final, exiba a quantidade total de números que foram impressos.

export function exercicio9999(): void {

  let inicio: number = Number(prompt("Digite o valor inicial:"));
  let fim: number = Number(prompt("Digite o valor final:"));

  
  let idade: number = Number(prompt("Digite sua idade:"));

  
  if (inicio > fim) {
    let temp: number = inicio;
    inicio = fim;
    fim = temp;
  }

  
  let intervalo: number[] = [];

  
  for (let i = inicio; i <= fim; i++) {
    intervalo.push(i);
  }

  
  let contador: number = 0;

  let resultado: string = "Números válidos (múltiplos e divisores da idade):\n";

  for (let i = 0; i < intervalo.length; i++) {

    let numero: number = intervalo[i];

    if (numero % idade === 0 && idade % numero === 0) {
      console.log(numero);
      resultado += `${numero}\n`;
      contador++;
    }
  }

  resultado += `\nTotal de números encontrados: ${contador}`;

  alert(resultado);
}