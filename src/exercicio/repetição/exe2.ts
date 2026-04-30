// 2. Desenvolva a tabuada de um número usando for.

export function exercicio22(): void {
  let numero: number = Number(prompt("Digite um número"));
  let resultado: string = "";

  for (let i = 1; i <= 10; i++) {
    resultado += `${numero} x ${i} = ${numero * i}\n`;
  }

  alert(resultado);
}