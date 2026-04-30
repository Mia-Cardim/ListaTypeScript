// 4. Faça um programa que leia um conjunto de números (X) e imprima a quantidade de
// números pares (QPares) e a quantidade de números ímpares (QImpares) lidos. Admita que o
// valor -1 é utilizado como sentinela para fim de leitura.
export function exercicio44(): void {
  let quantidadePares: number = 0;
  let quantidadeImpares: number = 0;

  let numero: number = Number(prompt("Digite um número (-1 para sair):"));

  while (numero != -1) {
    if (numero % 2 == 0) {
      quantidadePares++;
    } else {
      quantidadeImpares++;
    }

    numero = Number(prompt("Digite outro número (-1 para sair):"));
  }

  alert(
    `Quantidade de pares: ${quantidadePares}\n` +
    `Quantidade de ímpares: ${quantidadeImpares}`
  );
}