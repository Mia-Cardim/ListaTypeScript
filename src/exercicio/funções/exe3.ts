// 3. Crie uma função que recebe um número (ex: 5) e em seguida utilize loops aninhados para
// desenhar um triângulo de asteriscos no console.
// Exemplo para entrada 3:
// *
// **
// ***

function desenharTriangulo(numero: number): void {
  let resultado: string = "";

  for (let i = 1; i <= numero; i++) {
    for (let j = 1; j <= i; j++) {
      resultado += "*";
    }

    resultado += "\n";
  }

  console.log(resultado);
  alert(resultado);
}

export function exercicio333(): void {
  let numero: number = Number(prompt("Digite um número:"));

  desenharTriangulo(numero);
}