// 2. Faça um programa que leia um número indeterminado de notas ou -1 para encerrar. Após esta
// entrada de dados, faça o seguinte:
// a) Mostre a quantidade de notas que foram lidas.
// b) Exiba todas as notas na ordem em que foram informadas.
// c) Exiba todas as notas na ordem inversa à que foram informadas.
// d) Calcule e mostre a soma das notas.
// e) Calcule e mostre a média das notas.
// f) Calcule e mostre a quantidade de notas acima da média calculada.

export function exercicio2222(): void {

  let notas: number[] = [];
  let soma: number = 0;

  while (true) {
    let nota: number = Number(prompt("Digite uma nota (-1 para encerrar):"));

    if (nota === -1) {
      break;
    }

    notas.push(nota);
    soma += nota;
  }

  let quantidade: number = notas.length;

  let ordemNormal: string = notas.join(", ");

  let ordemInversa: string = [...notas].reverse().join(", ");

  let media: number = quantidade > 0 ? soma / quantidade : 0;

  
  let acimaMedia: number = 0;

  for (let i = 0; i < notas.length; i++) {
    if (notas[i] > media) {
      acimaMedia++;
    }
  }

  let resultado: string = "";

  resultado += `Quantidade de notas: ${quantidade}\n`;
  resultado += `Notas na ordem informada: ${ordemNormal}\n`;
  resultado += `Notas na ordem inversa: ${ordemInversa}\n`;
  resultado += `Soma das notas: ${soma}\n`;
  resultado += `Média das notas: ${media.toFixed(2)}\n`;
  resultado += `Notas acima da média: ${acimaMedia}\n`;

  alert(resultado);
}