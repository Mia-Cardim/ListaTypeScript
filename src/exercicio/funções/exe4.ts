


function calcularSaque(valor: number): void {
  let nota50: number = 0;
  let nota20: number = 0;
  let nota10: number = 0;

  while (valor >= 50) {
    valor -= 50;
    nota50++;
  }

  while (valor >= 20) {
    valor -= 20;
    nota20++;
  }

  while (valor >= 10) {
    valor -= 10;
    nota10++;
  }

  alert(
    `Notas de 50: ${nota50}\n` +
    `Notas de 20: ${nota20}\n` +
    `Notas de 10: ${nota10}`
  );
}

export function exercicio444(): void {
  let valor: number = Number(prompt("Digite o valor do saque:"));

  calcularSaque(valor);
}