// 1. Mostre-me as seguintes listas, derivadas de: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]
// a) Números pares
// b) Números ímpares
// c) Todos os múltiplos de 2,3 e 4
// d) Lista reversa
export function exercicio1111(): void {

  let numeros: number[] = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];

  
  let pares: number[] = [];

  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
      pares.push(numeros[i]);
    }
  }

  
  let impares: number[] = [];

  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 !== 0) {
      impares.push(numeros[i]);
    }
  }

  
  let mult2: number[] = [];
  let mult3: number[] = [];
  let mult4: number[] = [];

  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
      mult2.push(numeros[i]);
    }

    if (numeros[i] % 3 === 0) {
      mult3.push(numeros[i]);
    }

    if (numeros[i] % 4 === 0) {
      mult4.push(numeros[i]);
    }
  }

  
  let reversa: number[] = [...numeros].reverse();

  let resultado: string = "";

  resultado += `Números: ${numeros}\n`;
  resultado += `Pares: ${pares}\n`;
  resultado += `Ímpares: ${impares}\n`;
  resultado += `Múltiplos de 2: ${mult2}\n`;
  resultado += `Múltiplos de 3: ${mult3}\n`;
  resultado += `Múltiplos de 4: ${mult4}\n`;
  resultado += `Reversa: ${reversa}\n`;

  alert(resultado);
}